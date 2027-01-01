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
  "polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)";

const SOCIAL_CLIP =
  "polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)";

const SLIDES: SlideItem[] = [
  {
    id: "ranks",
    titleBefore: "توی ",
    titleHighlight: "فصل‌های رقابتی",
    titleAfter: " سکه جمع کن و جایزه ببر!",
    desc: "چالش‌های سرور را انجام بده، توی جدول بالا برو و اعتبار خرید یا اشتراک VIP ببر.",
    btnLabel: "دیدن فصل‌ها",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/50960642-a3cf-4b21-aaf7-55c56f67dae0/slide-ranks.webp",
    accent: "#45e3d1",
    glow: "radial-gradient(circle at 30% 45%, rgba(69,227,209,0.22), transparent 62%)",
    btnBg: "linear-gradient(90deg, #45e3d1, #38bdf8)",
    btnText: "#061518",
    to: "/vip",
    icon: "trophy",
  },
  {
    id: "buy",
    titleBefore: "خرید مطمئن از ",
    titleHighlight: "شاپ مارکت",
    titleAfter: "!",
    desc: "اسکین‌ها و آیتم‌های بازی را با قیمت شفاف و نمایش زمان ترید همین الان پیدا کن.",
    btnLabel: "رفتن به شاپ مارکت",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/e9dad2a5-fa80-407e-ab08-cb402f366212/slide-buy.webp",
    accent: "#45e3d1",
    glow: "radial-gradient(circle at 30% 45%, rgba(16,185,129,0.22), transparent 62%)",
    btnBg: "linear-gradient(90deg, #45e3d1, #22c55e)",
    btnText: "#051911",
    to: "/market",
    icon: "bag",
  },
  {
    id: "sell",
    titleBefore: "فروش سریع آیتم در ",
    titleHighlight: "شاپ مارکت",
    titleAfter: "!",
    desc: "به‌زودی می‌تونی آیتم‌های خودت را برای همه‌ی بازی‌های محبوب با تسویه سریع بفروشی.",
    btnLabel: "مشاهده مارکت",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/c8a294f8-bb0f-469b-bcea-45816c4c1b0b/slide-sell.webp",
    accent: "#a855f7",
    glow: "radial-gradient(circle at 30% 45%, rgba(168,85,247,0.26), transparent 62%)",
    btnBg: "linear-gradient(90deg, #a855f7, #ec4899)",
    btnText: "#ffffff",
    to: "/market",
    icon: "tag",
  },
  {
    id: "iranai",
    titleBefore: "سوالی داری؟ از ",
    titleHighlight: "IranAI",
    titleAfter: " بپرس!",
    desc: "راهنمای رایگان شاپ مارکت، Trade URL، سرورها، ماینکرافت، کالاف و GTA همیشه کنارته.",
    btnLabel: "گفتگو با IranAI",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/7a800cee-2759-4b70-a329-731ab2415121/slide-iranai.webp",
    accent: "#45e3d1",
    glow: "radial-gradient(circle at 30% 45%, rgba(139,92,246,0.28), transparent 62%)",
    btnBg: "linear-gradient(90deg, #45e3d1, #8b5cf6)",
    btnText: "#09071a",
    action: "ai",
    icon: "bot",
  },
  {
    id: "stream",
    titleBefore: "استریمر شو و با ",
    titleHighlight: "Iran Gaming",
    titleAfter: " همکاری کن!",
    desc: "اگر استریم می‌کنی یا سرور داری، راهنمای شروع سریع و همکاری را اینجا ببین.",
    btnLabel: "دیدن راهنما",
    image:
      "https://iranserver.lovable.app/__l5e/assets-v1/9f4b97ad-e93b-4379-9e7e-53e19b7d514e/slide-stream.webp",
    accent: "#ec4899",
    glow: "radial-gradient(circle at 30% 45%, rgba(236,72,153,0.24), transparent 62%)",
    btnBg: "linear-gradient(90deg, #ec4899, #a855f7)",
    btnText: "#ffffff",
    to: "/guide",
    icon: "radio",
  },
];

const SOCIALS = [
  { name: "Telegram", color: "#38bdf8", href: "" },
  { name: "Instagram", color: "#f43f5e", href: "" },
  { name: "Discord", color: "#818cf8", href: "" },
  { name: "YouTube", color: "#ef4444", href: "" },
  { name: "Rubika", color: "#a855f7", href: "" },
  { name: "Aparat", color: "#ed145b", href: "" },
];

function SlideIcon({ name }: { name: SlideItem["icon"] }) {
  if (name === "bag") return <ShoppingBag className="h-4 w-4" />;
  if (name === "tag") return <Tag className="h-4 w-4" />;
  if (name === "bot") return <Bot className="h-4 w-4" />;
  if (name === "radio") return <Radio className="h-4 w-4" />;
  return <Trophy className="h-4 w-4" />;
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
    // جهت RTL: کشیدن به راست/چپ اسلاید را عوض می‌کند
    if (diff > 0) {
      setIndex((i) => (i + 1) % SLIDES.length);
    } else {
      setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
    }
  }

  return (
    <section
      dir="rtl"
      className="mx-auto w-full max-w-6xl select-none px-3 pt-2"
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        style={{ background: `${current.glow}, linear-gradient(180deg, #0b1318 0%, #090c14 100%)` }}
        className="relative touch-pan-y overflow-hidden rounded-2xl border border-white/10 px-4 pb-3 pt-4 transition-colors duration-300"
      >
        <div className="text-center">
          <h2 className="text-base font-extrabold leading-relaxed text-white sm:text-xl">
            {current.titleBefore}
            <span
              className="relative inline-block pb-1"
              style={{ color: current.accent }}
            >
              {current.titleHighlight}
              <span
                className="absolute inset-x-0 bottom-0 h-[3px] -rotate-1 rounded-full"
                style={{ backgroundColor: current.accent }}
              />
            </span>
            {current.titleAfter}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-6 text-slate-300 sm:text-sm">
            {current.desc}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 sm:justify-center sm:gap-10">
          {current.action === "ai" ? (
            <button
              type="button"
              onClick={onOpenAi}
              style={{
                clipPath: BUTTON_CLIP,
                background: current.btnBg,
                color: current.btnText,
              }}
              className="flex shrink-0 items-center gap-2 px-4 py-2.5 text-xs font-extrabold shadow-lg transition hover:brightness-110 active:scale-95 sm:px-6 sm:text-sm"
            >
              <SlideIcon name={current.icon} />
              <span>{current.btnLabel}</span>
            </button>
          ) : (
            <Link
              to={current.to ?? "/market"}
              style={{
                clipPath: BUTTON_CLIP,
                background: current.btnBg,
                color: current.btnText,
              }}
              className="flex shrink-0 items-center gap-2 px-4 py-2.5 text-xs font-extrabold shadow-lg transition hover:brightness-110 active:scale-95 sm:px-6 sm:text-sm"
            >
              <SlideIcon name={current.icon} />
              <span>{current.btnLabel}</span>
            </Link>
          )}

          <img
            src={current.image}
            alt={current.titleHighlight}
            draggable={false}
            className="h-24 w-36 object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.55)] sm:h-32 sm:w-52"
          />
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5">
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
                  width: active ? 24 : 8,
                  backgroundColor: active ? current.accent : "rgba(255,255,255,0.28)",
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
        {SOCIALS.map((social) => {
          const inner = (
            <span
              className="block truncate text-center text-[11px] font-bold"
              style={{ color: social.color }}
            >
              {social.name}
            </span>
          );
          const className =
            "border border-white/10 bg-[#0d141c]/90 px-2 py-2 transition hover:border-white/25 hover:bg-[#131d28]";
          return social.href ? (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              style={{ clipPath: SOCIAL_CLIP }}
              className={className}
            >
              {inner}
            </a>
          ) : (
            <button
              key={social.name}
              type="button"
              style={{ clipPath: SOCIAL_CLIP }}
              onClick={() => alert(`لینک ${social.name} به‌زودی اضافه می‌شود.`)}
              className={className}
            >
              {inner}
            </button>
          );
        })}
      </div>
    </section>
  );
}
