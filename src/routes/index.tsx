import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeft,
  Bot,
  Check,
  ChevronDown,
  Crown,
  Gamepad2,
  Headphones,
  MessageSquare,
  Server,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { useState } from "react";

import { useAuthModal } from "../components/auth-modal";
import { useMarket } from "../components/market-store";
import { discountPercent, rarityMeta } from "../lib/market-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Iran Gaming | خرید و فروش اسکین CS2 و سرور اختصاصی" },
      {
        name: "description",
        content:
          "مارکت اسکین CS2 با تحویل آنی، خرید و مدیریت سرور اختصاصی CS2 و اشتراک VIP در Iran Gaming.",
      },
      {
        property: "og:title",
        content: "Iran Gaming | خرید و فروش اسکین CS2 و سرور اختصاصی",
      },
      {
        property: "og:description",
        content:
          "مارکت اسکین CS2 با تحویل آنی، خرید و مدیریت سرور اختصاصی CS2 و اشتراک VIP در Iran Gaming.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const CARD_CLIP =
  "polygon(12px 0%, 100% 0%, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0% 100%, 0% 12px)";

function formatToman(value: number) {
  return `${value.toLocaleString("fa-IR")} تومان`;
}

const STATS = [
  { label: "آنلاین", value: "549", icon: Activity, color: "text-emerald-400" },
  { label: "بازیکن", value: "854", icon: Gamepad2, color: "text-cyan-400" },
  { label: "سرور", value: "375", icon: Server, color: "text-sky-400" },
  { label: "اعضا", value: "104,963", icon: Users, color: "text-violet-400" },
  { label: "VIP", value: "979", icon: Crown, color: "text-amber-400" },
];

const QUICK_LINKS = [
  { label: "فروشگاه استیم", to: "/market" as const, icon: Store, color: "text-violet-300" },
  { label: "خرید سرور", to: "/servers" as const, icon: ShoppingBag, color: "text-cyan-300" },
  { label: "اشتراک VIP", to: "/vip" as const, icon: Crown, color: "text-amber-300" },
  { label: "سرورهای من", to: "/my-servers" as const, icon: Server, color: "text-emerald-300" },
  { label: "آموزش و راهنما", to: "/guide" as const, icon: MessageSquare, color: "text-pink-300" },
];

const STREAMERS = [
  { name: "mhd_gaming", viewers: 32, live: true, color: "from-violet-500 to-fuchsia-500" },
  { name: "ir_romi", viewers: 18, live: true, color: "from-cyan-500 to-blue-500" },
  { name: "arian_a", viewers: 14, live: false, color: "from-emerald-500 to-teal-500" },
  { name: "young_iran", viewers: 9, live: false, color: "from-amber-500 to-orange-500" },
];

const SAMPLE_SERVERS = [
  { name: "#1 Iran Public CS2", ip: "sv1.irangaming.gg:27015", players: "20/24", ping: "18ms", mode: "Public" },
  { name: "#2 Mirage Retakes", ip: "sv2.irangaming.gg:27016", players: "9/10", ping: "21ms", mode: "Retakes" },
  { name: "#3 1v1 Arena VIP", ip: "sv3.irangaming.gg:27017", players: "14/16", ping: "16ms", mode: "1v1" },
];

const SERVER_MODES = ["Public", "Mix / Match", "Competitive", "Deathmatch", "Aim / AWP", "1v1", "Prop Hunt", "FACEIT"];

const BUY_STEPS = [
  {
    step: "۱",
    title: "پلن را انتخاب کنید",
    desc: "نوع سرور، تعداد پلیر و دوره را مشخص کنید؛ قیمت همان لحظه نمایش داده می‌شود.",
  },
  {
    step: "۲",
    title: "فاکتور را پرداخت کنید",
    desc: "فاکتور را بررسی کرده و از درگاه یا موجودی کیف پول پرداخت کنید.",
  },
  {
    step: "۳",
    title: "سرور را تحویل بگیرید",
    desc: "تحویل خودکار است و بعد از چند ثانیه از بخش سرورهای من قابل مدیریت است.",
  },
];

const FEATURE_GROUPS = [
  {
    title: "مودها و ظاهر",
    items: ["پشتیبانی از مپ‌های سفارشی", "حالت ریتیکس و تمرینی", "تنظیمات مسابقه", "سفارشی‌سازی HUD"],
  },
  {
    title: "مدیریت دسترسی",
    items: ["مدیریت ادمین‌ها", "مدیریت VIP", "سیستم رنک", "ادمین تحت وب"],
  },
  {
    title: "کنترل سرور",
    items: ["پنل کامند (RCON)", "ری‌استارت و خاموش/روشن", "لاگ دیسکورد", "مدیریت ورکشاپ"],
  },
  {
    title: "تنظیمات پیشرفته",
    items: ["کانفیگ آماده", "سیستم بن و کیک", "پیام‌های خودکار", "بکاپ منظم"],
  },
];

const ADVANTAGES = [
  {
    title: "تحویل آنی و خودکار",
    desc: "بلافاصله بعد از ثبت سفارش، سرور یا آیتم بدون معطلی فعال و ارسال می‌شود.",
    icon: Zap,
  },
  {
    title: "پنل مدیریت کامل",
    desc: "ادمین، VIP، مپ، رنک و کانفیگ‌ها را مستقیم از داخل سایت کنترل کنید.",
    icon: Server,
  },
  {
    title: "اشتراک VIP اول‌دار",
    desc: "با ارتقای سطح VIP، دسترسی به امکانات ویژه و ورود حتی در سرور پر.",
    icon: Crown,
  },
  {
    title: "پرداخت امن با کیف پول",
    desc: "امکان بررسی دقیق فاکتور قبل از پرداخت و بازگشت وجه در صورت لغو ترید.",
    icon: Wallet,
  },
  {
    title: "پشتیبانی آنلاین",
    desc: "راهنمای کامل، ایران‌ای‌آی و پشتیبانی سریع برای رفع مشکلات ترید و سرور.",
    icon: Headphones,
  },
];

type FaqCategory = "server" | "vip" | "market";

const FAQ_DATA: Record<FaqCategory, { q: string; a: string }[]> = {
  server: [
    {
      q: "چطور سرور CS2 بخرم و چقدر طول می‌کشد؟",
      a: "در صفحه سرورها، مود و تعداد پلیر را انتخاب کن. پس از ثبت، سرور به‌صورت خودکار در بخش سرورهای من آماده مدیریت است.",
    },
    {
      q: "دوره‌های خرید و تمدید سرور چیست؟",
      a: "پلن‌ها به‌صورت ماهانه، سه‌ماهه و شش‌ماهه ارائه می‌شوند و هر زمان قابل تمدید هستند.",
    },
    {
      q: "سرور را از کجا مدیریت کنم؟",
      a: "از تب «سرورهای من» در منوی پایین می‌توانی وضعیت روشن/خاموش، ری‌استارت و تنظیمات را کنترل کنی.",
    },
  ],
  vip: [
    {
      q: "اشتراک VIP چه امکاناتی دارد؟",
      a: "اسلات رزروشده، تگ اختصاصی، اولویت ورود به سرور، دسترسی به اسکین‌ها و امکانات ویژه داخل بازی.",
    },
    {
      q: "آیا می‌توانم لول VIP را ارتقا دهم؟",
      a: "بله، از صفحه اشتراک VIP هر زمان می‌توانی سطح خودت را تا لول ۱۰ ارتقا دهی.",
    },
  ],
  market: [
    {
      q: "دریافت اسکین از استیم مارکت چطور انجام می‌شود؟",
      a: "کافیست Steam Trade URL خودت را هنگام ثبت سفارش وارد کنی؛ آیتم‌ها با برچسب ارسال آنی در چند دقیقه ترید می‌شوند.",
    },
    {
      q: "اگر ترید ناموفق شود چه اتفاقی می‌افتد؟",
      a: "در صورت لغو یا ناموفق شدن ترید، مبلغ به‌صورت خودکار به کیف پول حساب برمی‌گردد.",
    },
  ],
};

function HomePage() {
  const { openAuth } = useAuthModal();
  const { items, addToCart } = useMarket();
  const [gameTab, setGameTab] = useState<"cs2" | "dota2">("cs2");
  const [faqTab, setFaqTab] = useState<FaqCategory>("server");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredItems = items.slice(0, 4);

  return (
    <div dir="rtl" className="space-y-6 pb-4">
      {/* نوار آمار */}
      <section className="grid grid-cols-5 gap-1.5 rounded-2xl border border-white/10 bg-[#171324]/90 p-2">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-0.5 rounded-xl bg-white/[0.03] px-1 py-2 text-center"
            >
              <Icon className={`size-4 ${stat.color}`} />
              <span className="text-[11px] font-bold text-white tabular-nums">
                {stat.value}
              </span>
              <span className="text-[9px] text-white/55">{stat.label}</span>
            </div>
          );
        })}
      </section>

      {/* دسترسی سریع */}
      <section className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {QUICK_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#1a1528] px-3 py-2 text-xs font-medium text-white/90 transition hover:border-violet-400/50"
            >
              <Icon className={`size-3.5 ${item.color}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </section>

      {/* کارت هیرو اصلی */}
      <section className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#231942] via-[#151226] to-[#0f172a] p-5 shadow-[0_12px_40px_rgba(88,28,135,0.28)]">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 -left-16 size-48 rounded-full bg-violet-500/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -bottom-16 size-48 rounded-full bg-cyan-500/15 blur-3xl"
        />

        <div className="relative space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className="flex size-11 items-center justify-center bg-gradient-to-br from-violet-500 to-cyan-400 p-[2px]"
                style={{
                  clipPath:
                    "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                }}
              >
                <div
                  className="flex size-full items-center justify-center bg-[#141022] text-sm font-black text-white"
                  style={{
                    clipPath:
                      "polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)",
                  }}
                >
                  IG
                </div>
              </div>
              <div>
                <p className="text-sm font-extrabold tracking-wide text-white">
                  IRAN GAMING
                </p>
                <p className="text-[10px] tracking-[0.2em] text-violet-300">
                  CS COMMUNITY
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openAuth}
              className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300"
            >
              آنلاین
            </button>
          </div>

          <div className="space-y-2 text-center">
            <h1 className="text-xl leading-snug font-black text-white sm:text-2xl">
              خرید و فروش آیتم‌های CS2
              <br />
              <span className="bg-gradient-to-l from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                خرید سرورهای اختصاصی CS2
              </span>
            </h1>
            <p className="mx-auto max-w-md text-xs leading-6 text-white/70">
              مارکت امن اسکین CS2 با ترید سریع و قیمت لحظه‌ای به تومان، همراه با
              راه‌اندازی فوری سرور اختصاصی و پنل مدیریت حرفه‌ای.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Link
              to="/servers"
              className="flex flex-col items-center justify-center gap-1 bg-gradient-to-l from-violet-600 to-fuchsia-600 px-2 py-2.5 text-center text-[11px] font-bold text-white transition hover:brightness-110"
              style={{ clipPath: CARD_CLIP }}
            >
              <Server className="size-4" />
              <span>خرید سرور CS2</span>
            </Link>
            <Link
              to="/market"
              className="flex flex-col items-center justify-center gap-1 border border-cyan-400/40 bg-cyan-500/15 px-2 py-2.5 text-center text-[11px] font-bold text-cyan-200 transition hover:bg-cyan-500/25"
              style={{ clipPath: CARD_CLIP }}
            >
              <ShoppingCart className="size-4" />
              <span>بازار آیتم‌ها</span>
            </Link>
            <Link
              to="/my-servers"
              className="flex flex-col items-center justify-center gap-1 border border-white/15 bg-white/5 px-2 py-2.5 text-center text-[11px] font-bold text-white/90 transition hover:bg-white/10"
              style={{ clipPath: CARD_CLIP }}
            >
              <Gamepad2 className="size-4" />
              <span>لیست سرورها</span>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-1">
            <Link
              to="/market"
              className="rounded-lg bg-white/5 px-3 py-1 text-[10px] text-white/75 hover:text-white"
            >
              خرید آیتم CS2
            </Link>
            <Link
              to="/market"
              className="rounded-lg bg-white/5 px-3 py-1 text-[10px] text-white/75 hover:text-white"
            >
              فروش آیتم CS2
            </Link>
            <Link
              to="/vip"
              className="rounded-lg bg-amber-500/15 px-3 py-1 text-[10px] font-semibold text-amber-300"
            >
              اشتراک VIP
            </Link>
          </div>
        </div>
      </section>

      {/* استریمرهای فارسی‌زبان */}
      <section className="space-y-2.5 rounded-2xl border border-white/10 bg-[#151120] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="size-2 animate-pulse rounded-full bg-rose-500" />
            <h2 className="text-sm font-bold text-white">استریمرهای فارسی‌زبان</h2>
          </div>
          <span className="text-[11px] text-white/55">نمونه • ۱۴۰ نفر</span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1">
          {STREAMERS.map((s) => (
            <div key={s.name} className="flex shrink-0 flex-col items-center gap-1.5">
              <div
                className={`relative flex size-14 items-center justify-center rounded-full bg-gradient-to-br ${s.color} p-[2px]`}
              >
                <div className="flex size-full items-center justify-center rounded-full bg-[#120e1c] text-xs font-bold text-white">
                  {s.name.slice(0, 2).toUpperCase()}
                </div>
                {s.live && (
                  <span className="absolute -bottom-1 rounded-full bg-rose-600 px-1.5 py-0.5 text-[8px] font-bold text-white">
                    زنده
                  </span>
                )}
              </div>
              <span className="max-w-16 truncate text-[10px] text-white/80">
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* بازار استیم */}
      <section className="space-y-4 rounded-3xl border border-cyan-500/20 bg-gradient-to-b from-[#13192c] to-[#120f1e] p-4">
        <div className="space-y-1 text-center">
          <h2 className="text-xl font-black text-white">بازار استیم</h2>
          <p className="text-xs text-white/65">
            خرید و فروش اسکین‌های CS2 و Dota 2 با تحویل آنی
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <Link
            to="/market"
            className="rounded-xl bg-cyan-500/20 py-2 text-center text-xs font-bold text-cyan-200 ring-1 ring-cyan-400/30"
          >
            خرید آیتم
          </Link>
          <Link
            to="/market"
            className="rounded-xl bg-emerald-500/15 py-2 text-center text-xs font-bold text-emerald-200 ring-1 ring-emerald-400/30"
          >
            فروش آیتم
          </Link>
          <Link
            to="/guide"
            className="rounded-xl bg-violet-500/15 py-2 text-center text-xs font-bold text-violet-200 ring-1 ring-violet-400/30"
          >
            راهنمای ترید
          </Link>
        </div>

        <ul className="space-y-1.5 text-[11px] text-white/75">
          <li className="flex items-center gap-2">
            <TrendingUp className="size-3.5 text-cyan-400" />
            <span>فیلتر سایش (Float)، ارسال آنی و قیمت لحظه‌ای به تومان</span>
          </li>
          <li className="flex items-center gap-2">
            <Zap className="size-3.5 text-amber-400" />
            <span>تحویل خودکار و سریع روی Steam Trade URL</span>
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheck className="size-3.5 text-emerald-400" />
            <span>بازگشت خودکار مبلغ در صورت ناموفق بودن ترید</span>
          </li>
        </ul>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setGameTab("cs2")}
            className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${
              gameTab === "cs2"
                ? "bg-amber-500/25 text-amber-200 ring-1 ring-amber-400/50"
                : "bg-white/5 text-white/60"
            }`}
          >
            CS2
          </button>
          <button
            type="button"
            onClick={() => setGameTab("dota2")}
            className={`flex-1 rounded-xl py-2 text-xs font-bold transition ${
              gameTab === "dota2"
                ? "bg-rose-500/25 text-rose-200 ring-1 ring-rose-400/50"
                : "bg-white/5 text-white/60"
            }`}
          >
            Dota 2
          </button>
        </div>

        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">پیشنهادهای بازار</h3>
          <Link
            to="/market"
            className="flex items-center gap-1 text-xs font-semibold text-cyan-300"
          >
            <span>همه آیتم‌ها</span>
            <ArrowLeft className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {featuredItems.map((item) => {
            const off = discountPercent(item.price, item.oldPrice);
            const rarity = rarityMeta[item.rarity];
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-2 rounded-2xl border border-white/10 bg-[#1a1528] p-2.5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-1 text-[9px]">
                    {item.instant ? (
                      <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-300">
                        ارسال آنی
                      </span>
                    ) : (
                      <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-white/60">
                        {item.wear ?? "ویژه"}
                      </span>
                    )}
                    {off > 0 && (
                      <span className="rounded-full bg-rose-500/20 px-1.5 py-0.5 font-bold text-rose-300">
                        {off}%-
                      </span>
                    )}
                  </div>

                  <div className="flex h-20 items-center justify-center rounded-xl bg-gradient-to-br from-white/5 to-violet-500/10">
                    <Sparkles className="size-7 text-violet-300/70" />
                  </div>

                  <div>
                    <p className={`text-[10px] font-semibold ${rarity.className}`}>
                      {item.wear ?? item.category}
                      {item.statTrak ? " • StatTrak" : ""}
                    </p>
                    <h4 className="line-clamp-1 text-xs font-bold text-white">
                      {item.name}
                    </h4>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-extrabold text-cyan-300 tabular-nums">
                    {formatToman(item.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => addToCart(item.id)}
                    className="w-full rounded-xl bg-violet-600/85 py-1.5 text-[11px] font-bold text-white transition hover:bg-violet-500"
                  >
                    افزودن به سبد
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* لیست سرورها */}
      <section className="space-y-3 rounded-2xl border border-white/10 bg-[#151120] p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white">لیست سرورها</h2>
          <Link
            to="/my-servers"
            className="flex items-center gap-1 text-xs text-cyan-300"
          >
            <span>مشاهده همه</span>
            <ArrowLeft className="size-3.5" />
          </Link>
        </div>

        <div className="space-y-2">
          {SAMPLE_SERVERS.map((srv) => (
            <div
              key={srv.ip}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white">{srv.name}</p>
                <p className="truncate font-mono text-[10px] text-white/50">
                  {srv.ip}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-[10px]">
                <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-bold text-emerald-300">
                  {srv.ping}
                </span>
                <span className="rounded-md bg-violet-500/15 px-1.5 py-0.5 font-bold text-violet-200">
                  {srv.players}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* اشتراک VIP و خرید سرور */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          to="/vip"
          className="space-y-2 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/15 to-[#171324] p-4"
        >
          <Crown className="size-6 text-amber-300" />
          <h3 className="text-base font-black text-white">اشتراک VIP</h3>
          <p className="text-xs leading-5 text-white/70">
            امکانات ویژه بازیکنان، مقایسه لول‌ها تا سطح ۱۰ و ورود اولویت‌دار به سرورها.
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-300">
            <span>مشاهده پلن‌ها</span>
            <ArrowLeft className="size-3.5" />
          </span>
        </Link>

        <Link
          to="/servers"
          className="space-y-2 rounded-2xl border border-violet-400/30 bg-gradient-to-br from-violet-500/15 to-[#171324] p-4"
        >
          <Server className="size-6 text-violet-300" />
          <h3 className="text-base font-black text-white">خرید سرور CS2</h3>
          <p className="text-xs leading-5 text-white/70">
            سرور آماده با تحویل فوری، پنل کنترل کامل و مودهای پرطرفدار ایرانی.
          </p>
          <div className="flex flex-wrap gap-1 pt-1">
            {SERVER_MODES.slice(0, 6).map((mode) => (
              <span
                key={mode}
                className="rounded-md bg-white/10 px-1.5 py-0.5 text-[9px] text-white/80"
              >
                {mode}
              </span>
            ))}
          </div>
        </Link>
      </section>

      {/* تورنمنت و دستیار */}
      <section className="grid grid-cols-2 gap-2.5">
        <Link
          to="/guide"
          className="space-y-1.5 rounded-2xl border border-cyan-400/25 bg-[#141a2b] p-3.5"
        >
          <Bot className="size-5 text-cyan-300" />
          <h3 className="text-xs font-bold text-white">راهنما و IranAI</h3>
          <p className="text-[10px] leading-4 text-white/60">
            آموزش قدم‌به‌قدم خرید، Trade URL و تنظیم سرور.
          </p>
        </Link>
        <Link
          to="/servers"
          className="space-y-1.5 rounded-2xl border border-fuchsia-400/25 bg-[#1f1329] p-3.5"
        >
          <Trophy className="size-5 text-fuchsia-300" />
          <h3 className="text-xs font-bold text-white">تورنمنت‌های CS2</h3>
          <p className="text-[10px] leading-4 text-white/60">
            رقابت‌های فصلی و میکس/مچ تیم‌های ایرانی.
          </p>
        </Link>
      </section>

      {/* چطور سرور CS2 بخرم؟ */}
      <section className="space-y-3 rounded-2xl border border-white/10 bg-[#151120] p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-black text-white">چطور سرور بخرم؟</h2>
            <p className="text-[11px] text-white/60">از انتخاب پلن تا تحویل در سه قدم</p>
          </div>
          <Link
            to="/servers"
            className="text-xs font-bold text-violet-300"
          >
            شروع خرید
          </Link>
        </div>

        <div className="space-y-2.5">
          {BUY_STEPS.map((s) => (
            <div
              key={s.step}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-600/30 text-sm font-black text-violet-200">
                {s.step}
              </span>
              <div>
                <h3 className="text-xs font-bold text-white">{s.title}</h3>
                <p className="mt-0.5 text-[11px] leading-5 text-white/65">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ویژگی‌های موجود در سرورها */}
      <section className="space-y-3">
        <h2 className="text-base font-black text-white">
          ویژگی‌های موجود در سرورهای CS2
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {FEATURE_GROUPS.map((group) => (
            <div
              key={group.title}
              className="space-y-2 rounded-2xl border border-white/10 bg-[#151120] p-3"
            >
              <h3 className="text-xs font-bold text-violet-200">{group.title}</h3>
              <ul className="space-y-1">
                {group.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-1.5 text-[10px] text-white/75"
                  >
                    <Check className="size-3 shrink-0 text-emerald-400" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* مزایای ما */}
      <section className="space-y-2.5 rounded-2xl border border-white/10 bg-[#151120] p-4">
        <h2 className="text-base font-black text-white">مزایای Iran Gaming</h2>
        <div className="space-y-2">
          {ADVANTAGES.map((adv) => {
            const Icon = adv.icon;
            return (
              <div
                key={adv.title}
                className="flex items-start gap-3 rounded-xl bg-white/[0.03] p-3"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-200">
                  <Icon className="size-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white">{adv.title}</h3>
                  <p className="mt-0.5 text-[11px] leading-5 text-white/65">
                    {adv.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* سوالات متداول */}
      <section className="space-y-3 rounded-2xl border border-white/10 bg-[#151120] p-4">
        <div className="text-center">
          <h2 className="text-base font-black text-white">سوالات متداول</h2>
          <p className="mt-0.5 text-[11px] text-white/60">
            پاسخ پرسش‌های رایج درباره خرید سرور، VIP و اسکین
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-white/5 p-1">
          {[
            { key: "server" as const, label: "خرید سرور" },
            { key: "vip" as const, label: "اشتراک VIP" },
            { key: "market" as const, label: "آیتم استیم" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setFaqTab(tab.key);
                setOpenFaq(0);
              }}
              className={`rounded-lg py-1.5 text-[11px] font-bold transition ${
                faqTab === tab.key
                  ? "bg-violet-600 text-white"
                  : "text-white/65 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {FAQ_DATA[faqTab].map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-right text-xs font-bold text-white"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-white/60 transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-white/10 px-3 py-2.5 text-[11px] leading-6 text-white/70">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* دعوت به اقدام پایانی */}
      <section className="space-y-3 rounded-3xl border border-violet-500/30 bg-gradient-to-br from-[#231942] to-[#120f1e] p-5 text-center">
        <h2 className="text-lg font-black text-white">
          سرور CS2، اشتراک VIP یا آیتم استیم؟
        </h2>
        <p className="text-xs text-white/70">همه‌چیز با تحویل سریع از همین‌جا شروع کنید.</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            to="/servers"
            className="rounded-xl bg-gradient-to-l from-violet-600 to-fuchsia-600 px-5 py-2.5 text-xs font-bold text-white"
          >
            خرید سرور
          </Link>
          <Link
            to="/vip"
            className="rounded-xl border border-amber-400/40 bg-amber-500/15 px-5 py-2.5 text-xs font-bold text-amber-200"
          >
            اشتراک VIP
          </Link>
          <Link
            to="/market"
            className="rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 text-xs font-bold text-cyan-200"
          >
            بازار آیتم
          </Link>
        </div>
      </section>

      {/* فوتر */}
      <footer className="space-y-4 rounded-2xl border border-white/10 bg-[#120e1c] p-4 text-xs text-white/70">
        <div className="space-y-1">
          <p className="text-base font-black text-white">IRAN GAMING</p>
          <p className="text-[11px] leading-5 text-white/60">
            مرجع خرید و فروش اسکین CS2، اشتراک VIP و سرورهای اختصاصی گیمینگ.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <Link to="/servers" className="hover:text-white">
            خرید سرور
          </Link>
          <Link to="/market" className="hover:text-white">
            استیم مارکت
          </Link>
          <Link to="/vip" className="hover:text-white">
            اشتراک VIP
          </Link>
          <Link to="/my-servers" className="hover:text-white">
            سرورهای من
          </Link>
          <Link to="/guide" className="hover:text-white">
            راهنما و آموزش
          </Link>
          <Link to="/admin" className="hover:text-white">
            پنل مدیریت
          </Link>
        </div>

        <p className="border-t border-white/10 pt-3 text-center text-[10px] text-white/45">
          © 2026 Iran Gaming — نسخه نمایشی (تمامی آمار و آیتم‌ها نمونه هستند)
        </p>
      </footer>
    </div>
  );
}
