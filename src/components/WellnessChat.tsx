"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "How do I improve my gut health?",
  "Best supplements for stress?",
  "Why am I Vitamin D deficient?",
  "Foods for better sleep?",
];

export default function WellnessChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Namaste! I'm **Niro**, your AI wellness guide from Nirogyn. Ask me anything about nutrition, gut health, supplements, sleep, stress, or any wellness topic. I'm here to help. 🌿",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg || loading) return;
    setInput("");

    const newMessages: Message[] = [...messages, { role: "user", content: msg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "Sorry, I had trouble connecting. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  // Render markdown-like bold (**text**) to <strong>
  function renderContent(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i}>{part.slice(2, -2)}</strong>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  }

  return (
    <>
      <button
        className={`fixed bottom-5 right-5 z-[170] inline-flex h-14 w-14 items-center justify-center rounded-2xl border shadow-[0_14px_32px_rgba(16,63,34,0.28)] transition-all duration-300 md:bottom-7 md:right-7 ${
          open
            ? "border-[rgba(16,63,34,0.25)] bg-white text-[var(--forest)]"
            : "border-transparent bg-[var(--forest)] text-white hover:bg-[var(--forest-mid)]"
        }`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Open wellness chat"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <circle cx="9" cy="10" r="0.8" fill="currentColor" />
            <circle cx="12" cy="10" r="0.8" fill="currentColor" />
            <circle cx="15" cy="10" r="0.8" fill="currentColor" />
          </svg>
        )}
      </button>

      {open && (
        <>
      <div
        className="fixed bottom-22 right-4 z-[170] flex h-[min(76vh,620px)] w-[min(94vw,390px)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-[rgba(16,63,34,0.14)] bg-white shadow-[0_22px_58px_rgba(16,63,34,0.24)] transition-all duration-300 md:bottom-24 md:right-7"
        role="dialog"
        aria-label="Wellness chatbot"
      >
        <div className="flex items-center gap-3 border-b border-[rgba(16,63,34,0.1)] bg-[linear-gradient(135deg,#113a20,#235f34)] px-4 py-3.5 text-white">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/18 text-base backdrop-blur-sm">
            <span>🌿</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-semibold">Niro</div>
            <div className="truncate text-[11px] text-white/80">AI Wellness Guide · Nirogyn</div>
          </div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/85">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            <span>Online</span>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto bg-[linear-gradient(180deg,rgba(248,250,247,0.95),rgba(243,247,241,0.95))] px-3.5 py-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex w-full ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="mr-2 mt-1 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[var(--forest)] text-[11px] font-semibold text-white">N</div>
              )}
              <div
                className={`max-w-[83%] rounded-2xl px-3.5 py-2.5 text-sm leading-6 shadow-[0_6px_16px_rgba(16,63,34,0.08)] ${
                  msg.role === "user"
                    ? "rounded-br-md bg-[var(--forest)] text-white"
                    : "rounded-bl-md border border-[rgba(16,63,34,0.1)] bg-white text-[var(--text-dark)]"
                }`}
              >
                {msg.content.split("\n").map((line, li) => (
                  <p key={li} style={{ margin: li === 0 ? 0 : "0.4rem 0 0" }}>
                    {renderContent(line)}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex w-full justify-start">
              <div className="mr-2 mt-1 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[var(--forest)] text-[11px] font-semibold text-white">N</div>
              <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-[rgba(16,63,34,0.1)] bg-white px-3 py-2.5 shadow-[0_6px_16px_rgba(16,63,34,0.08)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage)] animate-pulse" />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage)] animate-pulse" style={{ animationDelay: "120ms" }} />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--sage)] animate-pulse" style={{ animationDelay: "240ms" }} />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {messages.length === 1 && (
          <div className="border-t border-[rgba(16,63,34,0.1)] bg-white px-3.5 py-3">
            <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Suggested questions</div>
            <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                className="rounded-full border border-[rgba(16,63,34,0.16)] bg-[rgba(126,200,90,0.08)] px-3 py-1.5 text-xs font-medium text-[var(--forest)] transition-colors hover:bg-[rgba(126,200,90,0.16)]"
                onClick={() => send(s)}
              >
                {s}
              </button>
            ))}
            </div>
          </div>
        )}

        <form
          className="flex items-center gap-2 border-t border-[rgba(16,63,34,0.1)] bg-white px-3.5 py-3"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <input
            ref={inputRef}
            className="h-10 flex-1 rounded-full border border-[rgba(16,63,34,0.17)] bg-[rgba(249,245,238,0.64)] px-3.5 text-sm text-[var(--forest)] outline-none transition focus:border-[var(--sage)]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about nutrition, gut health, sleep…"
            disabled={loading}
            autoComplete="off"
          />
          <button
            type="submit"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--forest)] text-white transition hover:bg-[var(--forest-mid)] disabled:cursor-not-allowed disabled:opacity-50"
            disabled={loading || !input.trim()}
            aria-label="Send"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>

        <div className="bg-white px-3.5 pb-3 text-center text-[10px] text-[var(--text-muted)]">
          Powered by Nirogyn · Not a substitute for medical advice
        </div>
      </div>

        <div className="fixed inset-0 z-[160] bg-black/28 md:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
        </>
      )}
    </>
  );
}
