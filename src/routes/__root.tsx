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
  BookOpen,
  Crown,
  Gamepad2,
  Home,
  LogIn,
  Menu,
  Server,
  ServerCog,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Store,
  User,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { AuthProvider, useAuthModal } from "../components/auth-modal";
import { IranAiChat } from "../components/iran-ai-chat";
import { MarketProvider } from "../components/market-store";
import { TopBanner } from "../components/top-banner";

const OCTAGON =
  "polygon(28% 0%, 72% 0%, 100% 28%, 100% 72%, 72% 100%, 28% 100%, 0% 72%, 0% 28%)";

const HEX_LOGO =
  "polygon(25% 4%, 75% 4%, 100% 50%, 75% 96%, 25% 96%, 0% 50%)";

type LiveTrade = {
  id: string;
  action: "خرید" | "فروش";
  user: string;
  item: string;
  price: number;
  time: string;
  image?: string;
};

// فعلاً نمونه‌ی خریدهای اخیر است؛ بعد از اتصال به فروشگاه واقعی، از سرور پر می‌شود
const SAMPLE_TRADES: LiveTrade[] = [
  {
    id: "t1",
    action: "خرید",
    user: "sina001",
    item: "Olive Polycam",
    price: 139000,
    time: "۳ دقیقه پیش",
  },
  {
    id: "t2",
    action: "خرید",
    user: "erbuse",
    item: "Red Quartz",
    price: 76000,
    time: "۱ ساعت پیش",
  },
  {
    id: "t3",
    action: "فروش",
    user: "ali_cs",
    item: "AWP | Safari Mesh",
    price: 215000,
    time: "۲ ساعت پیش",
  },
  {
    id: "t4",
    action: "خرید",
    user: "mmd_pro",
    item: "AK-47 | Slate",
    price: 340000,
    time: "۳ ساعت پیش",
  },
  {
    id: "t5",
    action: "خرید",
    user: "parsa_gg",
    item: "Deagle | Blue Ply",
    price: 92000,
    time: "۵ ساعت پیش",
  },
];

const HEADER_STATS = [
  {
    label: "آنلاین",
    value: "549",
    icon: Activity,
    color: "text-emerald-400",
    bg: "bg-emerald-500/15 ring-emerald-400/25",
  },
  {
    label: "بازیکن",
    value: "854",
    icon: Gamepad2,
    color: "text-cyan-400",
    bg: "bg-cyan-500/15 ring-cyan-400/25",
  },
  {
    label: "سرور",
    value: "375",
    icon: Server,
    color: "text-violet-400",
    bg: "bg-violet-500/15 ring-violet-400/25",
  },
  {
    label: "اعضا",
    value: "104,963",
    icon: Users,
    color: "text-slate-200",
    bg: "bg-slate-400/15 ring-slate-300/20",
  },
  {
    label: "وی‌آی‌پی",
    value: "979",
    icon: Crown,
    color: "text-amber-400",
    bg: "bg-amber-500/15 ring-amber-400/25",
  },
];

const QUICK_LINKS = [
  { label: "شاپ مارکت", to: "/market" as const, icon: Store, accent: "text-violet-400" },
  { label: "سرور ها", to: "/servers" as const, icon: ShoppingCart, accent: "text-violet-300" },
  { label: "اشتراک VIP", to: "/vip" as const, icon: Crown, accent: "text-amber-300" },
  { label: "سرورهای من", to: "/my-servers" as const, icon: ServerCog, accent: "text-emerald-300" },
  { label: "صفحه اصلی", to: "/" as const, icon: Home, accent: "text-cyan-300" },
  { label: "راهنما", to: "/guide" as const, icon: BookOpen, accent: "text-fuchsia-300" },
];

const navBtnBase =
  "flex h-full flex-col items-center justify-end gap-1.5 rounded-xl pb-1 pt-2 text-[11px] font-medium transition-colors";
const navBtnActive = "font-bold text-cyan-300";
const navBtnIdle = "text-[#b6bdd4] hover:text-white";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Iran Gaming | شاپ مارکت و پنل سرور" },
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

function LiveTradesBar({ trades = SAMPLE_TRADES }: { trades?: LiveTrade[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ active: boolean; startX: number; scrollLeft: number }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
  });
  const [paused, setPaused] = useState(false);

  // حرکت نرم خودکار وقتی کاربر دست نزده است
  useEffect(() => {
    if (paused) return;
    const el = scrollerRef.current;
    if (!el) return;

    const timer = window.setInterval(() => {
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      if (atEnd) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: 300, behavior: "smooth" });
      }
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") {
      setPaused(true);
      return;
    }
    const el = scrollerRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    setPaused(true);
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const el = scrollerRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragState.current.active) {
      dragState.current.active = false;
      scrollerRef.current?.releasePointerCapture?.(e.pointerId);
    }
    setPaused(false);
  };

  return (
    <div className="mx-auto mt-2 max-w-6xl px-2.5">
      <div
        ref={scrollerRef}
        dir="ltr"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="flex cursor-grab select-none snap-x snap-mandatory gap-2.5 overflow-x-auto py-0.5 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {trades.map((t) => {
          const isBuy = t.action === "خرید";
          return (
            <div
              key={t.id}
              className={`flex h-[54px] w-[82vw] max-w-[330px] shrink-0 snap-start items-center gap-2.5 rounded-full border bg-gradient-to-r px-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition ${
                isBuy
                  ? "border-cyan-400/75 from-[#0d2233] via-[#101626] to-[#0b1f30]"
                  : "border-fuchsia-400/70 from-[#23122e] via-[#121426] to-[#26112c]"
              }`}
            >
              {/* تصویر یا آیکون آیتم (سمت چپ) */}
              <div className="flex h-10 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/[0.06]">
                {t.image ? (
                  <img
                    src={t.image}
                    alt={t.item}
                    draggable={false}
                    className="h-full w-full object-contain p-0.5"
                  />
                ) : (
                  <ShoppingBag
                    className={`size-5 ${isBuy ? "text-cyan-300" : "text-fuchsia-300"}`}
                  />
                )}
              </div>

              {/* نام آیتم و زمان (وسط) */}
              <div className="min-w-0 flex-1 text-left leading-tight">
                <div
                  className={`truncate text-[13px] font-bold ${
                    isBuy ? "text-cyan-300/90" : "text-fuchsia-300/90"
                  }`}
                >
                  {t.item}
                </div>
                <div className="text-[11px] text-white/60" dir="rtl">
                  {t.time}
                </div>
              </div>

              {/* خرید/فروش + نام کاربر + قیمت (سمت راست) */}
              <div className="shrink-0 pl-1 pr-3 text-right leading-tight" dir="rtl">
                <div className="flex items-center justify-end gap-1.5 text-[11px]">
                  <span
                    className={`font-bold ${isBuy ? "text-cyan-300" : "text-fuchsia-300"}`}
                  >
                    {t.action}
                  </span>
                  <span className="max-w-[72px] truncate text-white/65" dir="ltr">
                    {t.user}
                  </span>
                </div>
                <div
                  className={`flex items-baseline justify-end gap-1 text-[13px] font-black tabular-nums ${
                    isBuy ? "text-cyan-300" : "text-fuchsia-300"
                  }`}
                >
                  <span>{t.price.toLocaleString("en-US")}</span>
                  <span className="text-[9px] font-medium text-white/70">تومان</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HeaderLoginButton() {
  const { openAuth } = useAuthModal();
  return (
    <button
      type="button"
      onClick={openAuth}
      className="flex shrink-0 items-center gap-2 rounded-2xl border border-violet-300/35 bg-gradient-to-l from-violet-600 to-violet-500 px-5 py-3 text-sm font-extrabold text-white shadow-[0_0_22px_rgba(139,92,246,0.5)] transition active:scale-95"
    >
      <LogIn className="size-4" />
      <span>ورود/ثبت نام</span>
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
      <User className="size-6 stroke-[1.7]" />
      <span className="truncate">پروفایل</span>
    </button>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const isMarket = pathname.startsWith("/market");
  const isServers = pathname === "/servers";
  const isMyServers = pathname.startsWith("/my-servers");
  const isVip = pathname.startsWith("/vip");
  const isProfile = pathname.startsWith("/profile");

  // در همه‌ی صفحات به‌جز صفحه اصلی، هدر باریک می‌ماند و صفحه نرم روی شروع محتوا می‌رود
  useEffect(() => {
    if (!isHome) {
      const id = window.requestAnimationFrame(() => {
        const el = mainRef.current;
        if (!el) return;
        const target = Math.max(0, el.offsetTop - 78);
        window.scrollTo({ top: target, behavior: "smooth" });
      });
      return () => window.cancelAnimationFrame(id);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, isHome]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MarketProvider>
          <div className="min-h-screen bg-[#0c0a14] text-white">
            {/* بنر کشیدنی ۵تایی و شبکه‌های اجتماعی */}
            {!isProfile && <TopBanner onOpenAi={() => setAiOpen(true)} />}

            {/* نوار کشیدنی خریدهای اخیر (نمونه) */}
            <LiveTradesBar />

            {/* هدر اصلی */}
            <header className="sticky top-0 z-30 mx-auto mt-2.5 max-w-6xl px-2.5">
              <div className="rounded-2xl border border-violet-400/35 bg-[#141026]/95 px-3 py-2.5 shadow-[0_10px_36px_rgba(0,0,0,0.5)] backdrop-blur">
                <div className="flex items-center justify-between gap-2.5">
                  {/* راست: دکمه‌ی همبرگری بزرگ + لوگو */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="منوی سایت"
                      onClick={() => setMenuOpen((v) => !v)}
                      className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-violet-300/35 bg-gradient-to-b from-violet-500 to-violet-700 text-white shadow-[0_0_22px_rgba(139,92,246,0.55)] transition active:scale-95 lg:hidden"
                    >
                      {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
                    </button>

                    <Link
                      to="/"
                      aria-label="بازگشت به صفحه اصلی Iran Gaming"
                      className="flex items-center gap-2.5"
                    >
                      <span
                        style={{ clipPath: HEX_LOGO }}
                        className={`flex size-11 items-center justify-center bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-sm font-black text-white transition ${
                          isHome
                            ? "shadow-[0_0_24px_rgba(69,227,209,0.8)] ring-2 ring-cyan-300/75"
                            : "shadow-[0_0_16px_rgba(168,85,247,0.55)]"
                        }`}
                      >
                        IG
                      </span>
                      <span className="hidden font-[Lalezar,sans-serif] text-xl tracking-wide text-white sm:block">
                        Iran Gaming
                      </span>
                    </Link>
                  </div>

                  {/* وسط: منوی دسکتاپ */}
                  <nav className="hidden items-center gap-1 lg:flex">
                    {QUICK_LINKS.map((item) => {
                      const active = pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                            active
                              ? "bg-violet-600/30 text-cyan-300"
                              : "text-white/75 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                    <Link
                      to="/admin"
                      className={`flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition ${
                        pathname.startsWith("/admin")
                          ? "bg-violet-600/30 text-cyan-300"
                          : "text-white/75 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <Settings className="size-3.5" />
                      مدیریت
                    </Link>
                  </nav>

                  {/* چپ: ورود/ثبت‌نام پهن */}
                  <HeaderLoginButton />
                </div>

                {/* نوار ۵ آمار افقی (نمونه) - فقط در صفحه اصلی */}
                {isHome && (
                  <div className="mt-2.5 flex items-center gap-3 overflow-x-auto border-t border-white/10 pt-2.5 lg:grid lg:grid-cols-5 lg:gap-2">
                    {HEADER_STATS.map((s) => {
                      const Icon = s.icon;
                      return (
                        <div
                          key={s.label}
                          className="flex shrink-0 items-center gap-2 lg:justify-center"
                        >
                          <span
                            className={`flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 ${s.bg} ${s.color}`}
                          >
                            <Icon className="size-4" />
                          </span>
                          <div className="leading-tight">
                            <div className="text-[10px] text-white/55">
                              {s.label}
                            </div>
                            <div className="text-sm font-black text-white tabular-nums">
                              {s.value}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* منوی همبرگری موبایل */}
                {menuOpen && (
                  <div className="mt-2.5 grid grid-cols-2 gap-1.5 border-t border-white/10 pt-2.5 lg:hidden">
                    {QUICK_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-bold text-white/90"
                        >
                          <Icon className={`size-4 ${item.accent}`} />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                    <Link
                      to="/admin"
                      onClick={() => setMenuOpen(false)}
                      className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-2.5 text-xs font-bold text-cyan-200"
                    >
                      <Settings className="size-4" />
                      <span>پنل مدیریت</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* ردیف دسترسی سریع بدون قاب - فقط در صفحه اصلی */}
              {isHome && (
                <div className="mt-2 flex items-center gap-5 overflow-x-auto px-2 py-2 lg:hidden">
                  {QUICK_LINKS.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.to;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex shrink-0 items-center gap-1.5 text-sm font-bold transition ${
                          active ? "text-cyan-300" : "text-white/85 hover:text-white"
                        }`}
                      >
                        <Icon className={`size-4 ${active ? "text-cyan-300" : item.accent}`} />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </header>

            {/* محتوای هر صفحه */}
            <main ref={mainRef} className="mx-auto max-w-6xl px-2.5 pb-28 pt-2 lg:pb-10">
              <Outlet />
            </main>

            {/* منوی پایین موبایل (در صفحه مارکت مخفی می‌شود) */}
            {!isMarket && (
              <nav
                aria-label="منوی پایین"
                className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#0e0c18]/98 px-1.5 pb-[max(env(safe-area-inset-bottom),8px)] pt-1 backdrop-blur lg:hidden"
              >
                <div className="mx-auto grid max-w-lg grid-cols-5 items-end gap-0.5">
                  {/* ۱. پروفایل (راست) */}
                  <ProfileBottomButton />

                  {/* ۲. سرور ها */}
                  <Link
                    to="/my-servers"
                    className={`${navBtnBase} ${isMyServers ? navBtnActive : navBtnIdle}`}
                  >
                    <Server className="size-6 stroke-[1.7]" />
                    <span className="truncate">سرور ها</span>
                  </Link>

                  {/* ۳. شاپ مارکت (وسط، برجسته هشت‌ضلعی) */}
                  <Link
                    to="/market"
                    className="relative -mt-7 flex h-full flex-col items-center justify-end gap-1 pb-1"
                  >
                    <span
                      style={{ clipPath: OCTAGON }}
                      className="flex size-[62px] items-center justify-center bg-[#0e0c18] p-[3px] shadow-[0_0_26px_rgba(124,58,237,0.5)]"
                    >
                      <span
                        style={{ clipPath: OCTAGON }}
                        className="flex size-full items-center justify-center bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 p-[2.5px]"
                      >
                        <span
                          style={{ clipPath: OCTAGON }}
                          className="flex size-full items-center justify-center bg-gradient-to-b from-[#1e1840] to-[#110e24] text-cyan-300"
                        >
                          <Store className="size-7 stroke-[2]" />
                        </span>
                      </span>
                    </span>
                    <span className="whitespace-nowrap text-[11px] font-black text-white">
                      شاپ مارکت
                    </span>
                  </Link>

                  {/* ۴. اشتراک VIP */}
                  <Link
                    to="/vip"
                    className={`${navBtnBase} ${isVip ? navBtnActive : navBtnIdle}`}
                  >
                    <Crown className="size-6 stroke-[1.7]" />
                    <span className="truncate">اشتراک VIP</span>
                  </Link>

                  {/* ۵. خرید سرور (چپ) */}
                  <Link
                    to="/servers"
                    className={`${navBtnBase} ${isServers ? navBtnActive : navBtnIdle}`}
                  >
                    <ServerCog className="size-6 stroke-[1.7]" />
                    <span className="truncate">خرید سرور</span>
                  </Link>
                </div>
              </nav>
            )}
          </div>

          <IranAiChat open={aiOpen} onClose={() => setAiOpen(false)} />
        </MarketProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
