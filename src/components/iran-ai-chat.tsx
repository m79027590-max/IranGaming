import { useState, useRef, useEffect, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, Send, X, ArrowLeft } from "lucide-react";
import {
  aiFallback,
  aiStarters,
  findAiTopic,
  type AiLink,
} from "../lib/iran-ai";

type Message = {
  id: number;
  role: "bot" | "user";
  text: string;
  to?: AiLink;
  toLabel?: string;
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    role: "bot",
    text: "سلام! من دستیار راهنمای Iran Gaming هستم. درباره شاپ مارکت، سرورها، Trade URL یا بازی‌ها بپرس.",
  },
];

export function IranAiChat({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  if (!open) return null;

  function ask(text: string) {
    const clean = text.trim();
    if (!clean) return;

    const topic = findAiTopic(clean);
    const now = Date.now();
    const userMsg: Message = { id: now, role: "user", text: clean };
    const botMsg: Message = topic
      ? {
          id: now + 1,
          role: "bot",
          text: topic.answer,
          ...(topic.to && topic.toLabel
            ? { to: topic.to, toLabel: topic.toLabel }
            : {}),
        }
      : { id: now + 1, role: "bot", text: aiFallback };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-2 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="دستیار IranAI"
        onClick={(e) => e.stopPropagation()}
        className="flex h-[82vh] max-h-[640px] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#120f22] shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
      >
        {/* هدر چت */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#181330] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 text-white shadow-[0_0_16px_rgba(69,227,209,0.4)]">
              <Bot className="size-5" />
            </span>
            <div>
              <div className="text-sm font-black text-white">IranAI</div>
              <div className="text-[11px] text-cyan-300">
                دستیار راهنمای رایگان سایت
              </div>
            </div>
          </div>
          <button
            type="button"
            aria-label="بستن"
            onClick={onClose}
            className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 hover:text-white"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* پیام‌ها */}
        <div className="flex-1 space-y-3 overflow-y-auto p-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.role === "user" ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                  m.role === "user"
                    ? "bg-violet-600 text-white"
                    : "border border-white/10 bg-white/[0.06] text-white/90"
                }`}
              >
                <div>{m.text}</div>
                {m.to && m.toLabel && (
                  <Link
                    to={m.to}
                    onClick={onClose}
                    className="mt-2 inline-flex items-center gap-1 rounded-lg bg-cyan-400/15 px-2.5 py-1 text-[11px] font-bold text-cyan-300 hover:bg-cyan-400/25"
                  >
                    <span>{m.toLabel}</span>
                    <ArrowLeft className="size-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}

          {/* سوال‌های آماده */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {aiStarters.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => ask(topic.question)}
                className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1.5 text-[11px] font-bold text-cyan-200 transition active:scale-95"
              >
                {topic.question}
              </button>
            ))}
          </div>
          <div ref={endRef} />
        </div>

        {/* ورودی پیام */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-[#151129] p-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="سوال خود را بنویسید..."
            className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-cyan-400/50 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="ارسال"
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 text-white active:scale-95"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
