import { CONTACT_EMAIL } from "@/data/nav";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

/** Longest single question a visitor can send. */
export const MAX_QUESTION_CHARS = 2_000;
/** Most recent messages sent as context with each question. */
export const MAX_HISTORY = 20;
const MAX_TOTAL_CHARS = 60_000;

export const CHAT_UNAVAILABLE_MESSAGE = `Sorry — the AI backend is unreachable right now. Email ${CONTACT_EMAIL}.`;

/** Validates an untrusted request body. Returns only the known fields, or
 *  null when the body isn't a well-formed, reasonably sized conversation. */
export function parseChatMessages(body: unknown): ChatMessage[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_HISTORY) {
    return null;
  }

  const parsed: ChatMessage[] = [];
  let total = 0;
  for (const message of messages) {
    const { role, content } = (message ?? {}) as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim()) return null;
    if (role === "user" && content.length > MAX_QUESTION_CHARS) return null;
    total += content.length;
    parsed.push({ role, content });
  }

  if (total > MAX_TOTAL_CHARS || parsed[parsed.length - 1].role !== "user") return null;
  return parsed;
}
