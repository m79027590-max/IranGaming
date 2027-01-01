import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bot, Radio, ShoppingBag, Tag, Trophy } from "lucide-react";

type SlideItem = {
  id: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  desc: string;
  btnLabel: string;
  image: string;
  accent: string;
  glow: string;
  btnBg: string;
  btnText: string;
  to?: "/market" | "/guide" | "/vip" | "/servers";
  action?: "ai";
  icon: "bag" | "tag" | "bot" | "radio" | "trophy";
};

const BUTTON_CLIP =
  "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)";

const SOCIAL_CLIP = "polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)";

const SLIDES: SlideItem[] = [
  {
    id: "ranks",
    titleBefore: "توی ",
    titleHighlight: "فصل‌های رقابتی",
    titleAfter: " سکه جمع کن و جایزه ببر!",
    desc: "چالش‌های سرور را انجام بده، توی جدول\nبالا برو و اعتبار خرید یا اشتراک VIP ببر.",
    btnLabel: "دیدن فصل‌ها",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/50960642-a3cf-4b21-aaf7-55c56f67dae0/slide-ranks.webp",
    accent: "#45e3d1",
    glow: "radial-gradient(ellipse at 50% 45%, rgba(69,227,209,0.22), transparent 65%)",
    btnBg: "#45e3d1",
    btnText: "#071a1c",
    to: "/vip",
    icon: "trophy",
  },
  {
    id: "buy",
    titleBefore: "خرید مطمئن از ",
    titleHighlight: "شاپ مارکت",
    titleAfter: "!",
    desc: "اسکین‌ها و آیتم‌های بازی را با قیمت شفاف\nو نمایش زمان ترید همین الان پیدا کن.",
    btnLabel: "رفتن به شاپ مارکت",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/e9dad2a5-fa80-407e-ab08-cb402f366212/slide-buy.webp",
    accent: "#45e3d1",
    glow: "radial-gradient(ellipse at 50% 45%, rgba(16,185,129,0.22), transparent 65%)",
    btnBg: "#45e3d1",
    btnText: "#071a1c",
    to: "/market",
    icon: "bag",
  },
  {
    id: "sell",
    titleBefore: "فروش سریع آیتم در ",
    titleHighlight: "شاپ مارکت",
    titleAfter: "!",
    desc: "به‌زودی می‌تونی آیتم‌های خودت را\nبرای همه‌ی بازی‌های محبوب بفروشی.",
    btnLabel: "فروش آیتم",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/c8a294f8-bb0f-469b-bcea-45816c4c1b0b/slide-sell.webp",
    accent: "#a855f7",
    glow: "radial-gradient(ellipse at 50% 45%, rgba(168,85,247,0.28), transparent 65%)",
    btnBg: "#a855f7",
    btnText: "#ffffff",
    to: "/market",
    icon: "tag",
  },
  {
    id: "iranai",
    titleBefore: "سوالی داری؟ از ",
    titleHighlight: "IranAI",
    titleAfter: " بپرس!",
    desc: "راهنمای رایگان شاپ مارکت، سرورها،\nماینکرافت، کالاف و GTA همیشه کنارته.",
    btnLabel: "گفتگو با IranAI",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/7a800cee-2759-4b70-a329-731ab2415121/slide-iranai.webp",
    accent: "#45e3d1",
    glow: "radial-gradient(ellipse at 50% 45%, rgba(139,92,246,0.28), transparent 65%)",
    btnBg: "#45e3d1",
    btnText: "#071a1c",
    action: "ai",
    icon: "bot",
  },
  {
    id: "stream",
    titleBefore: "استریمر شو و با ",
    titleHighlight: "Iran Gaming",
    titleAfter: " همکاری کن!",
    desc: "اگر استریم می‌کنی یا سرور داری،\nراهنمای شروع سریع را اینجا ببین.",
    btnLabel: "دیدن راهنما",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/9f4b97ad-e93b-4379-9e7e-53e19b7d514e/slide-stream.webp",
    accent: "#ec4899",
    glow: "radial-gradient(ellipse at 50% 45%, rgba(236,72,153,0.24), transparent 65%)",
    btnBg: "#ec4899",
    btnText: "#ffffff",
    to: "/guide",
    icon: "radio",
  },
];

const SOCIALS = [
  {
    name: "Telegram",
    color: "#2ea6e0",
    bg: "rgba(46,166,224,0.12)",
    border: "rgba(46,166,224,0.35)",
    href: "",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current">
        <path d="M21.9 4.6c.3-1.2-.8-2.1-1.9-1.7L2.6 9.6c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 1.7 5.3c.3 1 1.6 1.3 2.3.5l2.5-2.6 4.7 3.4c.9.7 2.2.2 2.4-.9L21.9 4.6ZM8.3 13.1l9.2-5.8-7.4 7.1-.3 3.1-1.5-4.4Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.12)",
    border: "rgba(244,63,94,0.35)",
    href: "",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-current" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    name: "Discord",
    color: "#7c8cff",
    bg: "rgba(124,140,255,0.12)",
    border: "rgba(124,140,255,0.35)",
    href: "",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current">
        <path d="M19.3 5.4A16.5 16.5 0 0 0 15.2 4l-.2.5c1.4.4 2.1.9 2.9 1.6a12.3 12.3 0 0 0-5.9-1.3c-2.2 0-4.2.4-5.9 1.3.8-.7 1.7-1.3 2.9-1.6L8.8 4a16.5 16.5 0 0 0-4.1 1.4C2.2 9.1 1.5 12.7 1.8 16.2a16.6 16.6 0 0 0 5 2.5l1-1.6c-.6-.2-1.2-.5-1.7-.9l.4-.3c3.4 1.6 7.4 1.6 10.8 0l.4.3c-.5.4-1.1.7-1.7.9l1 1.6a16.6 16.6 0 0 0 5-2.5c.4-4.1-.7-7.7-2.7-10.8ZM8.7 14c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.35)",
    href: "",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current">
        <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15.2V8.8l5.2 3.2L10 15.2Z" />
      </svg>
    ),
  },
  {
    name: "Rubika",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.12)",
    border: "rgba(168,85,247,0.35)",
    href: "",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current">
        <path d="M12 2 4 6.5v11L12 22l8-4.5v-11L12 2Zm0 4.2 4.2 2.4v4.8L12 15.8l-4.2-2.4V8.6L12 6.2Z" />
      </svg>
    ),
  },
  {
    name: "Aparat",
    color: "#ed145b",
    bg: "rgba(237,20,91,0.12)",
    border: "rgba(237,20,91,0.35)",
    href: "",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-current">
        <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-3.2 6.2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Zm6.4 0a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4Z" />
      </svg>
    ),
  },
];

function SlideIcon({ name }: { name: SlideItem["icon"] }) {
  if (name === "bag") return <ShoppingBag className="h-5 w-5" />;
  if (name === "tag") return <Tag className="h-5 w-5" />;
  if (name === "bot") return <Bot className="h-5 w-5" />;
  if (name === "radio") return <Radio className="h-5 w-5" />;
  return <Trophy className="h-5 w-5" />;
}

export function TopBanner({ onOpenAi }: { onOpenAi?: () => void }) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[index] ?? SLIDES[0]!;

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    startX.current = e.clientX;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;
    const diff = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(diff) < 40) return;
    if (diff > 0) setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
    else setIndex((i) => (i + 1) % SLIDES.length);
  }

  return (
    <section className="mx-auto w-full max-w-6xl select-none px-2.5 pt-2">
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{
          background: `${current.glow}, linear-gradient(180deg, #061214 0%, #090b12 100%)`,
        }}
        className="relative touch-pan-y overflow-hidden rounded-xl border border-white/10 px-4 pb-3 pt-4"
      >
        <div dir="rtl" className="text-center">
          <h2 className="text-[19px] font-black leading-snug text-white sm:text-2xl">
            {current.titleBefore}
            <span className="relative inline-block pb-1" style={{ color: current.accent }}>
              {current.titleHighlight}
              <span
                className="absolute inset-x-0 bottom-0 h-[3px] -rotate-1 rounded-full"
                style={{ backgroundColor: current.accent }}
              />
            </span>
            {current.titleAfter}
          </h2>
          <p className="mx-auto mt-2 max-w-md whitespace-pre-line text-xs leading-6 text-slate-200/90 sm:text-sm">
            {current.desc}
          </p>
        </div>

        {/* جهت LTR تا دکمه دقیقاً چپ و تصویر دقیقاً راست قرار بگیرد */}
        <div dir="ltr" className="mt-4 flex items-center justify-between gap-2 sm:justify-center sm:gap-12">
          {current.action === "ai" ? (
            <button
              type="button"
              onClick={onOpenAi}
              style={{
                clipPath: BUTTON_CLIP,
                background: current.btnBg,
                color: current.btnText,
              }}
              className="flex min-w-[150px] shrink-0 items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold shadow-lg transition hover:brightness-110 active:scale-95 sm:min-w-[185px] sm:py-3.5 sm:text-base"
            >
              <span>{current.btnLabel}</span>
              <SlideIcon name={current.icon} />
            </button>
          ) : (
            <Link
              to={current.to ?? "/market"}
              style={{
                clipPath: BUTTON_CLIP,
                background: current.btnBg,
                color: current.btnText,
              }}
              className="flex min-w-[150px] shrink-0 items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold shadow-lg transition hover:brightness-110 active:scale-95 sm:min-w-[185px] sm:py-3.5 sm:text-base"
            >
              <span>{current.btnLabel}</span>
              <SlideIcon name={current.icon} />
            </Link>
          )}

          <img
            src={current.image}
            alt={current.titleHighlight}
            draggable={false}
            className="h-24 w-40 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)] sm:h-32 sm:w-56"
          />
        </div>

        <div className="mt-3 flex items-center justify-center gap-2">
          {SLIDES.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`اسلاید ${i + 1}`}
                onClick={() => setIndex(i)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: active ? 26 : 10,
                  backgroundColor: active ? current.accent : "rgba(255,255,255,0.28)",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* نوار شبکه‌های اجتماعی با آیکون */}
      <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
        {SOCIALS.map((social) => {
          const content = (
            <span className="flex items-center justify-center gap-1.5 text-[12px] font-bold">
              <span style={{ color: social.color }}>{social.icon}</span>
              <span className="truncate text-slate-100">{social.name}</span>
            </span>
          );
          const style: React.CSSProperties = {
            clipPath: SOCIAL_CLIP,
            backgroundColor: social.bg,
            borderColor: social.border,
          };
          const cls = "border px-2 py-2.5 transition hover:brightness-125";
          return social.href ? (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              style={style}
              className={cls}
            >
              {content}
            </a>
          ) : (
            <button
              key={social.name}
              type="button"
              style={style}
              onClick={() => alert(`لینک ${social.name} به‌زودی اضافه می‌شود.`)}
              className={cls}
            >
              {content}
            </button>
          );
        })}
      </div>
    </section>
  );
}
