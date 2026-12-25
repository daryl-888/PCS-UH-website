"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import TerminalCard from "@/components/TerminalCard";
import StatusBadge from "@/components/StatusBadge";
import {
  CHAT_UNAVAILABLE_MESSAGE,
  MAX_HISTORY,
  MAX_QUESTION_CHARS,
  type ChatMessage,
} from "@/lib/chat";
import { cn } from "@/lib/utils";

type DisplayMessage = ChatMessage & {
  /** shown to the visitor but never sent back as conversation context */
  failed?: boolean;
};

const GREETING: DisplayMessage = {
  role: "assistant",
  content:
    "Hey — I'm the PCS assistant. Ask me about dues, joining, workshops, or events.",
};

/** Site-wide floating "Ask PCS" launcher + chat panel, backed by /api/chat. */
export default function AskPCS() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<DisplayMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<AbortController | null>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Stop an in-flight answer if the widget goes away.
  useEffect(() => () => requestRef.current?.abort(), []);

  function replaceLast(message: DisplayMessage) {
    setMessages((prev) => [...prev.slice(0, -1), message]);
  }

  async function send() {
    const content = input.trim();
    if (!content || busy) return;

    const question: DisplayMessage = { role: "user", content };
    const history = [...messages.filter((m) => !m.failed), question]
      .slice(-MAX_HISTORY)
      .map(({ role, content }) => ({ role, content }));

    setMessages([...messages, question, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    const controller = new AbortController();
    requestRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error(`chat request failed: ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        replaceLast({ role: "assistant", content: answer });
      }
      if (!answer.trim()) throw new Error("empty chat response");
    } catch {
      if (controller.signal.aborted) return;
      replaceLast({ role: "assistant", content: CHAT_UNAVAILABLE_MESSAGE, failed: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close PCS assistant" : "Open PCS assistant"}
        whileTap={{ scale: 0.94 }}
        className={cn(
          "fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full",
          "border border-lineActive bg-panel text-gpu shadow-glow backdrop-blur-md",
          "transition-colors hover:bg-panelHigh"
        )}
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden />
        )}
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-label="PCS assistant"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-24 right-5 z-[60] w-[min(380px,calc(100vw-2.5rem))]"
          >
            <TerminalCard label="ASK_PCS.EXE" corners>
              <div className="flex items-center justify-between border-b border-line px-4 py-2">
                <StatusBadge label="AI_ONLINE" tone="green" />
              </div>

              <div
                ref={logRef}
                role="log"
                aria-label="Conversation"
                aria-busy={busy}
                tabIndex={0}
                className="flex h-80 flex-col gap-3 overflow-y-auto px-4 py-3"
              >
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={cn(
                      "max-w-[85%] rounded-lg border px-3 py-2 text-sm leading-relaxed",
                      m.role === "user"
                        ? "self-end border-lineActive bg-panelHigh text-textPrimary"
                        : "self-start border-line bg-black text-textSecondary"
                    )}
                  >
                    {m.content || (busy && i === messages.length - 1 ? "…" : "")}
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
                className="flex items-center gap-2 border-t border-line p-3"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about dues, events, workshops…"
                  aria-label="Message"
                  maxLength={MAX_QUESTION_CHARS}
                  autoFocus
                  className={cn(
                    "min-w-0 flex-1 rounded-md border border-line bg-black px-3 py-2 font-sans text-sm text-textPrimary",
                    "placeholder:text-textMuted focus:border-lineActive focus:outline-none"
                  )}
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  aria-label="Send"
                  className={cn(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-md border border-lineActive bg-panel text-gpu",
                    "transition-colors hover:bg-panelHigh disabled:cursor-not-allowed disabled:opacity-40"
                  )}
                >
                  <Send className="h-4 w-4" aria-hidden />
                </button>
              </form>
            </TerminalCard>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
