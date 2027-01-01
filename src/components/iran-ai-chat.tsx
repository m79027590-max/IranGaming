import { useState, useRef, useEffect, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, Send, X, ArrowLeft, Trash2 } from "lucide-react";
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
    text: "سلام! من دستیار هوشمند Iran Gaming هستم. هر سوالی درباره شاپ مارکت، سرورها، Trade URL یا بازی‌ها داری بپرس.",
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
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(2);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  if (!open) return null;

  function clearChat() {
    setMessages(INITIAL_MESSAGES);
    setInput("");
  }

  async function ask(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const userMsg: Message = { id: nextId.current++, role: "user", text: clean };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/public/iran-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updated.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json()) as { reply?: string | null };
      if (res.ok && data.reply) {
        const match = findAiTopic(clean);
        setMessages((prev) => [
          ...prev,
          {
            id: nextId.current++,
            role: "bot",
            text: data.reply as string,
            to: match?.to,
            toLabel: match?.toLabel,
          },
        ]);
        return;
      }
    } catch {
      // اگر سرویس در دسترس نبود به راهنمای رایگان داخل سایت برمی‌گردد
    } finally {
      setLoading(false);
    }

    const topic = findAiTopic(clean);
    setMessages((prev) => [
      ...prev,
      {
        id: nextId.current++,
        role: "bot",
        text: topic ? topic.answer : aiFallback,
        to: topic?.to,
        toLabel: topic?.toLabel,
      },
    ]);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(input);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-2 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="flex h-[82vh] max-h-[640px] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-violet-400/35 bg-[#120e22] shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* هدر */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#17122c] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 text-white shadow-[0_0_16px_rgba(69,227,209,0.4)]">
              <Bot className="size-5" />
            </span>
            <div>
              <div className="text-sm font-black text-white">IranAI</div>
              <div className="text-[11px] text-cyan-300">
                دستیار هوشمند Iran Gaming
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="پاک کردن گفتگو"
              onClick={clearChat}
              className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:text-white"
            >
              <Trash2 className="size-4" />
            </button>
            <button
              type="button"
              aria-label="بستن"
              onClick={onClose}
              className="flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 hover:text-white"
            >
              <X className="size-5" />
            </button>
          </div>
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

          {loading && (
            <div className="flex justify-end">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-3.5 py-2 text-xs text-cyan-200">
                در حال نوشتن...
              </div>
            </div>
          )}

          {/* سوال‌های آماده فقط در شروع گفتگو */}
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {aiStarters.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  disabled={loading}
                  onClick={() => void ask(topic.question)}
                  className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1.5 text-[11px] font-bold text-cyan-200 transition active:scale-95 disabled:opacity-50"
                >
                  {topic.question}
                </button>
              ))}
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* ورودی پیام */}
        <div className="border-t border-white/10 bg-[#151129] p-2.5">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              placeholder="هر سوالی داری بنویس..."
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-cyan-400/50 focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading}
              aria-label="ارسال"
              className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 text-white active:scale-95 disabled:opacity-50"
            >
              <Send className="size-4" />
            </button>
          </form>
          <p className="mt-1.5 text-center text-[10px] text-white/40">
            رمز عبور یا کدهای امنیتی را اینجا ارسال نکنید.
          </p>
        </div>
      </div>
    </div>
  );
}
