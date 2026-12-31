import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouterState,
} from "@tanstack/react-router";
import {
  Activity,
  Bot,
  BookOpen,
  Crown,
  Gamepad2,
  Home,
  LogIn,
  Menu,
  Server,
  ServerCog,
  Settings,
  ShoppingCart,
  Sparkles,
  Store,
  User,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { AuthProvider, useAuthModal } from "../components/auth-modal";
import { MarketProvider } from "../components/market-store";

const OCTAGON =
  "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)";

const HEX_LOGO =
  "polygon(25% 4%, 75% 4%, 100% 50%, 75% 96%, 25% 96%, 0% 50%)";

const BUTTON_CLIP =
  "polygon(14px 0%, 100% 0%, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0% 100%, 0% 14px)";

const SOCIAL_CLIP = "polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)";

const SLIDES = [
  {
    id: "ai",
    titleBefore: "سؤالی داری؟ از ",
    highlight: "IranAI",
    titleAfter: " بپرس!",
    subtitle:
      "درباره CS2، سرورها و بازار استیم بپرس و قدم‌به‌قدم راهنمایی بگیر.",
    cta: "گفتگو با IranAI",
    to: "/guide" as const,
  },
  {
    id: "market",
    titleBefore: "خرید سریع در ",
    highlight: "استیم مارکت",
    titleAfter: "",
    subtitle: "اسکین‌های CS2 با تحویل آنی، فیلتر سایش و قیمت به تومان.",
    cta: "ورود به مارکت",
    to: "/market" as const,
  },
  {
    id: "servers",
    titleBefore: "مدیریت و بازی در ",
    highlight: "سرورها",
    titleAfter: "",
    subtitle: "پینگ پایین، تنظیمات آماده و پشتیبانی سریع برای تیم‌ها.",
    cta: "مشاهده سرورها",
    to: "/servers" as const,
  },
];

// لینک‌های خودت را هر زمان خواستی داخل href بگذار
const SOCIALS = [
  { name: "Discord", href: "", border: "bg-[#6b76ff]", text: "text-[#8e96ff]" },
  { name: "Instagram", href: "", border: "bg-[#e1306c]", text: "text-[#ff6b9d]" },
  { name: "Telegram", href: "", border: "bg-[#29a9eb]", text: "text-[#58c4fb]" },
  { name: "YouTube", href: "", border: "bg-[#ff2b2b]", text: "text-[#ff6666]" },
  { name: "Rubika", href: "", border: "bg-[#00c48c]", text: "text-[#3ce0b0]" },
  { name: "Aparat", href: "", border: "bg-[#ed145b]", text: "text-[#ff5c8d]" },
];

const HEADER_STATS = [
  { label: "آنلاین", value: "549", icon: Activity, color: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30" },
  { label: "بازیکن", value: "854", icon: Gamepad2, color: "text-sky-300 bg-sky-500/15 border-sky-400/30" },
  { label: "سرور", value: "375", icon: Server, color: "text-violet-300 bg-violet-500/15 border-violet-400/30" },
  { label: "اعضا", value: "104,963", icon: Users, color: "text-zinc-200 bg-white/10 border-white/20" },
  { label: "وی‌آی‌پی", value: "979", icon: Crown, color: "text-amber-300 bg-amber-500/15 border-amber-400/30" },
];

const QUICK_LINKS = [
  { label: "صفحه اصلی", to: "/" as const, icon: Home, accent: "text-cyan-300" },
  { label: "فروشگاه استیم", to: "/market" as const, icon: Store, accent: "text-violet-300" },
  { label: "خرید سرور", to: "/servers" as const, icon: ShoppingCart, accent: "text-sky-300" },
  { label: "اشتراک VIP", to: "/vip" as const, icon: Crown, accent: "text-amber-300" },
  { label: "سرورهای من", to: "/my-servers" as const, icon: ServerCog, accent: "text-emerald-300" },
  { label: "راهنما", to: "/guide" as const, icon: BookOpen, accent: "text-fuchsia-300" },
];

const navBtnBase =
  "flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-medium transition-colors";
const navBtnActive = "text-cyan-300 font-bold";
const navBtnIdle = "text-white/65 hover:text-white";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Iran Gaming | مارکت اسکین CS2 و پنل سرور" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Lalezar&family=Vazirmatn:wght@400;500;700;800;900&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-[#0c0a14] font-[Vazirmatn,sans-serif] text-white antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function HeaderLoginButton() {
  const { openAuth } = useAuthModal();
  return (
    <button
      type="button"
      onClick={openAuth}
      className="flex shrink-0 items-center gap-1.5 rounded-xl border border-violet-300/35 bg-gradient-to-l from-violet-600 to-fuchsia-600 px-3 py-2 text-xs font-bold text-white shadow-[0_0_18px_rgba(139,92,246,0.45)] transition active:scale-95"
    >
      <LogIn className="size-4" />
      <span>ورود / ثبت‌نام</span>
    </button>
  );
}

function ProfileBottomButton() {
  const { openAuth } = useAuthModal();
  return (
    <button
      type="button"
      onClick={openAuth}
      className={`${navBtnBase} ${navBtnIdle}`}
    >
      <User className="size-6 stroke-[1.75]" />
      <span className="truncate">پروفایل</span>
    </button>
  );
}

function TopBanner() {
  const [active, setActive] = useState(0);
  const slide = SLIDES[active] ?? SLIDES[0]!;

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-2.5 px-3 pt-3">
      <div className="relative overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-l from-[#1a1333] via-[#131026] to-[#0f1c2e] p-4 shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1.5">
            <h2 className="text-base font-black text-white sm:text-lg">
              {slide.titleBefore}
              <span className="bg-gradient-to-l from-cyan-300 to-violet-400 bg-clip-text text-transparent">
                {slide.highlight}
              </span>
              {slide.titleAfter}
            </h2>
            <p className="line-clamp-2 text-[11px] leading-5 text-white/70 sm:text-xs">
              {slide.subtitle}
            </p>
            <div className="pt-1">
              <Link
                to={slide.to}
                className="inline-flex items-center gap-1.5 bg-gradient-to-l from-cyan-400 to-sky-500 px-4 py-1.5 text-xs font-extrabold text-[#0b1220] transition active:scale-95"
                style={{ clipPath: BUTTON_CLIP }}
              >
                <Sparkles className="size-3.5" />
                <span>{slide.cta}</span>
              </Link>
            </div>
          </div>

          <div
            aria-hidden
            className="grid size-14 shrink-0 place-items-center bg-gradient-to-br from-cyan-400/25 to-violet-500/35 p-[1.5px]"
            style={{ clipPath: OCTAGON }}
          >
            <div
              className="grid size-full place-items-center bg-[#120e21]"
              style={{ clipPath: OCTAGON }}
            >
              <Bot className="size-7 text-cyan-300" />
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`اسلاید ${idx + 1}`}
              onClick={() => setActive(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === active ? "w-5 bg-cyan-300" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 lg:grid-cols-6">
        {SOCIALS.map((social) => {
          const content = (
            <>
              <span className={`truncate text-[11px] font-bold ${social.text}`}>
                {social.name}
              </span>
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-[2.5px] ${social.border}`}
              />
            </>
          );

          const className =
            "relative flex h-9 items-center justify-center overflow-hidden bg-gradient-to-b from-[#1e1930] to-[#141022] px-2 transition hover:brightness-110";

          return social.href ? (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className={className}
              style={{ clipPath: SOCIAL_CLIP }}
            >
              {content}
            </a>
          ) : (
            <span
              key={social.name}
              className={`${className} opacity-75`}
              style={{ clipPath: SOCIAL_CLIP }}
            >
              {content}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";
  const isMarket = pathname.startsWith("/market");
  const isMyServers = pathname.startsWith("/my-servers");
  const isVip = pathname.startsWith("/vip");
  const isServers = pathname === "/servers" || pathname.startsWith("/servers/");
  const showTopBanner = !pathname.startsWith("/profile");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MarketProvider>
          {showTopBanner && <TopBanner />}

          {/* هدر قاب‌دار مطابق عکس و ویدیو */}
          <div className="mx-auto max-w-7xl px-3 pt-2.5">
            {/* نوار معامله‌ی زنده (نمونه) */}
            <div className="mb-2 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#141022]/90 px-3 py-1.5 text-[11px]">
              <div className="min-w-0 truncate">
                <span className="font-bold text-white">AWP | Safari Mesh</span>
                <span className="mr-2 text-white/45">۵ دقیقه پیش</span>
              </div>
              <div className="shrink-0 text-left">
                <span className="ml-1.5 text-emerald-300">خرید</span>
                <span className="font-bold text-white">۴۹,۰۰۰ ت</span>
              </div>
            </div>

            <header className="overflow-hidden rounded-2xl border border-cyan-400/25 bg-gradient-to-b from-[#17122b] to-[#110d20] shadow-[0_10px_30px_rgba(0,0,0,0.4)]">
              <div className="flex items-center justify-between gap-3 px-3 py-2.5">
                {/* راست: دکمه‌ی منو + لوگوی دور خط نارنجی (همیشه برمی‌گرداند به /) */}
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="باز کردن منو"
                    onClick={() => setMenuOpen((v) => !v)}
                    className="grid size-10 place-items-center rounded-xl border border-violet-300/30 bg-gradient-to-b from-violet-600 to-indigo-700 text-white shadow-[0_0_16px_rgba(124,58,237,0.4)] transition active:scale-95"
                  >
                    {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                  </button>

                  <Link
                    to="/"
                    aria-label="بازگشت به صفحه اصلی Iran Gaming"
                    className="group flex items-center gap-2 transition active:scale-95"
                  >
                    <span
                      className={`grid size-10 place-items-center bg-gradient-to-br from-cyan-300 via-violet-500 to-fuchsia-500 p-[2px] ${
                        isHome
                          ? "shadow-[0_0_22px_rgba(139,92,246,0.75)]"
                          : "shadow-[0_0_14px_rgba(56,189,248,0.4)]"
                      }`}
                      style={{ clipPath: HEX_LOGO }}
                    >
                      <span
                        className="grid size-full place-items-center bg-[#120d22] text-xs font-black tracking-tight text-white"
                        style={{ clipPath: HEX_LOGO }}
                      >
                        IG
                      </span>
                    </span>
                    <span className="hidden text-sm font-black tracking-wide text-white sm:inline">
                      Iran Gaming
                    </span>
                  </Link>
                </div>

                {/* منوی دسکتاپ */}
                <nav className="hidden items-center gap-5 text-xs font-bold lg:flex">
                  <Link to="/" className={isHome ? "text-cyan-300" : "text-white/75 hover:text-white"}>
                    خانه
                  </Link>
                  <Link to="/market" className={isMarket ? "text-cyan-300" : "text-white/75 hover:text-white"}>
                    استیم مارکت
                  </Link>
                  <Link to="/servers" className={isServers ? "text-cyan-300" : "text-white/75 hover:text-white"}>
                    سرور ها
                  </Link>
                  <Link to="/my-servers" className={isMyServers ? "text-cyan-300" : "text-white/75 hover:text-white"}>
                    سرورهای من
                  </Link>
                  <Link to="/vip" className={isVip ? "text-cyan-300" : "text-white/75 hover:text-white"}>
                    اشتراک VIP
                  </Link>
                  <Link to="/guide" className="text-white/75 hover:text-white">
                    آموزش
                  </Link>
                  <Link to="/admin" className="text-white/75 hover:text-white">
                    مدیریت
                  </Link>
                </nav>

                {/* چپ: دکمه‌ی ورود / ثبت‌نام */}
                <HeaderLoginButton />
              </div>

              {/* نوار ۵ آمار */}
              <div className="grid grid-cols-5 gap-1 border-t border-white/10 bg-black/25 px-2 py-2">
                {HEADER_STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="flex items-center justify-center gap-1 rounded-lg px-0.5 py-0.5"
                    >
                      <span
                        className={`hidden size-6 shrink-0 place-items-center rounded-md border sm:grid ${stat.color}`}
                      >
                        <Icon className="size-3.5" />
                      </span>
                      <div className="min-w-0 text-center sm:text-right">
                        <p className="truncate text-[9px] text-white/55">{stat.label}</p>
                        <p className="truncate text-[10px] font-black text-white sm:text-[11px]">
                          {stat.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* منوی بازشو با دکمه‌ی همبرگری */}
              {menuOpen && (
                <div className="grid grid-cols-2 gap-1.5 border-t border-white/10 bg-[#100c1d] p-2.5 text-xs font-bold">
                  <Link to="/" className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 hover:bg-white/10">
                    <Home className="size-4 text-cyan-300" />
                    صفحه اصلی
                  </Link>
                  <Link to="/market" className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 hover:bg-white/10">
                    <Store className="size-4 text-violet-300" />
                    استیم مارکت
                  </Link>
                  <Link to="/servers" className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 hover:bg-white/10">
                    <ServerCog className="size-4 text-sky-300" />
                    سرور ها
                  </Link>
                  <Link to="/my-servers" className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 hover:bg-white/10">
                    <Server className="size-4 text-emerald-300" />
                    سرورهای من
                  </Link>
                  <Link to="/vip" className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 hover:bg-white/10">
                    <Crown className="size-4 text-amber-300" />
                    اشتراک VIP
                  </Link>
                  <Link to="/guide" className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 hover:bg-white/10">
                    <BookOpen className="size-4 text-fuchsia-300" />
                    راهنما و آموزش
                  </Link>
                  <Link to="/admin" className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 px-3 py-2.5 text-violet-200">
                    <Settings className="size-4" />
                    پنل مدیریت
                  </Link>
                </div>
              )}
            </header>

            {/* ردیف دسترسی سریع زیر هدر */}
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
              {QUICK_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#141022]/85 px-3 py-1.5 text-[11px] font-bold text-white/85 transition hover:border-cyan-400/35 hover:text-white"
                  >
                    <Icon className={`size-3.5 ${item.accent}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <main className="mx-auto max-w-7xl px-3 py-5 pb-28 lg:pb-8">
            <Outlet />
          </main>

          {/* منوی پایین موبایل (در /market مخفی می‌شود تا با زیرمنوی مارکت تداخل نداشته باشد) */}
          {!isMarket && (
            <nav
              aria-label="منوی پایین"
              dir="rtl"
              className="fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] lg:hidden"
            >
              <div className="relative border-t border-white/15 bg-gradient-to-b from-[#1c1824] to-[#120f18] px-1 pt-1.5 pb-2 shadow-[0_-8px_30px_rgba(0,0,0,0.45)]">
                <div className="grid grid-cols-5 items-end gap-0.5">
                  <ProfileBottomButton />

                  <Link
                    to="/my-servers"
                    className={`${navBtnBase} ${isMyServers ? navBtnActive : navBtnIdle}`}
                  >
                    <Server className="size-6 stroke-[1.75]" />
                    <span className="truncate">سرورهای من</span>
                  </Link>

                  <Link
                    to="/market"
                    className="group relative -mt-8 flex flex-col items-center gap-1 pb-1"
                  >
                    <span
                      aria-hidden
                      className="absolute -top-1 h-[66px] w-[66px] bg-[#120f18]"
                      style={{ clipPath: OCTAGON }}
                    />
                    <span
                      className={`relative grid h-[58px] w-[58px] place-items-center bg-gradient-to-br from-cyan-300 via-sky-400 to-violet-600 p-[2.5px] transition-transform group-active:scale-95 ${
                        isMarket
                          ? "shadow-[0_0_24px_rgba(56,189,248,0.65)]"
                          : "shadow-[0_0_16px_rgba(56,189,248,0.35)]"
                      }`}
                      style={{ clipPath: OCTAGON }}
                    >
                      <span
                        className="grid h-full w-full place-items-center bg-gradient-to-b from-[#231942] to-[#3b2280]"
                        style={{ clipPath: OCTAGON }}
                      >
                        <Store className="size-7 text-cyan-200" />
                      </span>
                    </span>
                    <span className="whitespace-nowrap text-[11px] font-bold text-white">
                      استیم مارکت
                    </span>
                  </Link>

                  <Link
                    to="/vip"
                    className={`${navBtnBase} ${isVip ? navBtnActive : navBtnIdle}`}
                  >
                    <Crown className="size-6 stroke-[1.75]" />
                    <span className="truncate">اشتراک VIP</span>
                  </Link>

                  <Link
                    to="/servers"
                    className={`${navBtnBase} ${isServers ? navBtnActive : navBtnIdle}`}
                  >
                    <ServerCog className="size-6 stroke-[1.75]" />
                    <span className="truncate">سرور ها</span>
                  </Link>
                </div>
              </div>
            </nav>
          )}
        </MarketProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
