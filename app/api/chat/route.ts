import { CHAT_UNAVAILABLE_MESSAGE, parseChatMessages } from "@/lib/chat";

export const runtime = "nodejs";

const CHAT_BACKEND_URL = process.env.CHAT_BACKEND_URL ?? "https://chat.uh-pcs.org";
const CHAT_SHARED_SECRET = process.env.CHAT_SHARED_SECRET;

/** How long the backend gets to start answering (it may need to load a model). */
const RESPONSE_TIMEOUT_MS = 60_000;

const TEXT_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store",
};

function unavailable() {
  return new Response(CHAT_UNAVAILABLE_MESSAGE, { status: 502, headers: TEXT_HEADERS });
}

/**
 * Proxies chat requests to the PCS chatbot running on the club's home GPU
 * server. This runs server-side only, so CHAT_SHARED_SECRET never reaches
 * the browser — unlike embedding it directly in client JS, which would make
 * the "shared secret" visible to anyone via devtools.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = parseChatMessages(body);
  if (!messages) {
    return Response.json({ error: "Invalid messages" }, { status: 400 });
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (CHAT_SHARED_SECRET) {
    headers["X-PCS-Internal-Key"] = CHAT_SHARED_SECRET;
  }

  // The timeout covers only the wait for the first response, not the whole
  // stream; a visitor closing the page cancels the upstream generation.
  const timeout = new AbortController();
  const timer = setTimeout(() => timeout.abort(), RESPONSE_TIMEOUT_MS);

  try {
    const upstream = await fetch(`${CHAT_BACKEND_URL}/api/chat`, {
      method: "POST",
      headers,
      body: JSON.stringify({ messages }),
      signal: AbortSignal.any([request.signal, timeout.signal]),
    });
    if (!upstream.ok || !upstream.body) {
      console.error("[chat] backend responded with", upstream.status);
      return unavailable();
    }
    return new Response(upstream.body, { status: 200, headers: TEXT_HEADERS });
  } catch (error) {
    if (!request.signal.aborted) console.error("[chat] backend unreachable:", error);
    return unavailable();
  } finally {
    clearTimeout(timer);
  }
}
