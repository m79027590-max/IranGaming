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
  ShoppingCart,
  Store,
  User,
  Users,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { AuthProvider, useAuthModal } from "../components/auth-modal";
import { MarketProvider } from "../components/market-store";
import { TopBanner } from "../components/top-banner";

const OCTAGON =
  "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)";

const HEX_LOGO =
  "polygon(25% 4%, 75% 4%, 100% 50%, 75% 96%, 25% 96%, 0% 50%)";

const HEADER_STATS = [
  { label: "آنلاین", value: "549", icon: Activity, color: "text-emerald-300", bg: "bg-emerald-500/15" },
  { label: "بازیکن", value: "854", icon: Gamepad2, color: "text-cyan-300", bg: "bg-cyan-500/15" },
  { label: "سرور", value: "375", icon: Server, color: "text-violet-300", bg: "bg-violet-500/15" },
  { label: "اعضا", value: "104K", icon: Users, color: "text-amber-300", bg: "bg-amber-500/15" },
  { label: "VIP", value: "979", icon: Crown, color: "text-fuchsia-300", bg: "bg-fuchsia-500/15" },
];

const QUICK_LINKS = [
  { label: "صفحه اصلی", to: "/" as const, icon: Home, accent: "text-cyan-300" },
  { label: "شاپ مارکت", to: "/market" as const, icon: ShoppingCart, accent: "text-violet-300" },
  { label: "سرور ها", to: "/servers" as const, icon: Server, accent: "text-sky-300" },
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

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const isMarket = pathname.startsWith("/market");
  const isServers = pathname === "/servers";
  const isMyServers = pathname.startsWith("/my-servers");
  const isVip = pathname.startsWith("/vip");
  const isProfile = pathname.startsWith("/profile");

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MarketProvider>
          <div className="min-h-screen bg-[#0c0a14] text-white">
            {/* بنر کشیدنی ۵تایی و شبکه‌های اجتماعی */}
            {!isProfile && (
              <TopBanner
                onOpenAi={() =>
                  alert("پنجره‌ی گفتگوی IranAI در مرحله‌ی بعدی اضافه می‌شود.")
                }
              />
            )}

            {/* نوار معامله‌ی زنده (نمونه) */}
            <div className="mx-auto mt-2 max-w-6xl px-2.5">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#110f1d] px-3 py-1.5 text-[11px] text-white/80">
                <span className="flex items-center gap-1.5 truncate">
                  <span className="size-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  <span className="truncate font-medium">
                    معامله نمونه: AWP | Safari Mesh
                  </span>
                </span>
                <span className="shrink-0 font-bold text-cyan-300">
                  ۴۹,۰۰۰ تومان
                </span>
              </div>
            </div>

            {/* هدر اصلی */}
            <header className="sticky top-0 z-30 mx-auto mt-2 max-w-6xl px-2.5">
              <div className="rounded-2xl border border-violet-400/25 bg-[#120e21]/95 px-2.5 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur">
                <div className="flex items-center justify-between gap-2">
                  {/* راست: منو + لوگو */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="منوی سایت"
                      onClick={() => setMenuOpen((v) => !v)}
                      className="flex size-10 items-center justify-center rounded-xl border border-violet-300/30 bg-violet-600/80 text-white shadow-[0_0_14px_rgba(139,92,246,0.4)] transition active:scale-95 lg:hidden"
                    >
                      {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>

                    <Link
                      to="/"
                      aria-label="بازگشت به صفحه اصلی Iran Gaming"
                      className="flex items-center gap-2"
                    >
                      <span
                        style={{ clipPath: HEX_LOGO }}
                        className={`flex size-10 items-center justify-center bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 text-sm font-black text-white transition ${
                          isHome
                            ? "shadow-[0_0_24px_rgba(69,227,209,0.75)] ring-2 ring-cyan-300/70"
                            : "shadow-[0_0_14px_rgba(168,85,247,0.5)]"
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

                  {/* چپ: ورود/ثبت‌نام */}
                  <HeaderLoginButton />
                </div>

                {/* نوار ۵ آمار (نمونه) */}
                <div className="mt-2 grid grid-cols-5 gap-1.5 border-t border-white/10 pt-2">
                  {HEADER_STATS.map((s) => {
                    const Icon = s.icon;
                    return (
                      <div
                        key={s.label}
                        className="flex flex-col items-center gap-0.5 rounded-lg bg-white/[0.03] px-1 py-1.5 sm:flex-row sm:justify-center sm:gap-1.5"
                      >
                        <span
                          className={`flex size-6 shrink-0 items-center justify-center rounded-md ${s.bg} ${s.color}`}
                        >
                          <Icon className="size-3.5" />
                        </span>
                        <div className="text-center leading-tight sm:text-right">
                          <div className="text-[11px] font-black text-white">
                            {s.value}
                          </div>
                          <div className="text-[9px] text-white/55">
                            {s.label}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* منوی همبرگری موبایل */}
                {menuOpen && (
                  <div className="mt-2 grid grid-cols-2 gap-1.5 border-t border-white/10 pt-2 lg:hidden">
                    {QUICK_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold text-white/90"
                        >
                          <Icon className={`size-4 ${item.accent}`} />
                          <span>{item.label}</span>
                        </Link>
                      );
                    })}
                    <Link
                      to="/admin"
                      onClick={() => setMenuOpen(false)}
                      className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-2 text-xs font-bold text-cyan-200"
                    >
                      <Settings className="size-4" />
                      <span>پنل مدیریت</span>
                    </Link>
                  </div>
                )}
              </div>

              {/* ردیف دسترسی سریع */}
              <div className="mt-2 flex items-center gap-1.5 overflow-x-auto pb-1 lg:hidden">
                {QUICK_LINKS.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-bold transition ${
                        active
                          ? "border-cyan-300/40 bg-cyan-400/15 text-cyan-200"
                          : "border-white/10 bg-[#141022] text-white/75"
                      }`}
                    >
                      <Icon className={`size-3.5 ${item.accent}`} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </header>

            {/* محتوای هر صفحه */}
            <main className="mx-auto max-w-6xl px-2.5 pb-28 pt-3 lg:pb-10">
              <Outlet />
            </main>

            {/* منوی پایین موبایل (در صفحه مارکت مخفی می‌شود) */}
            {!isMarket && (
              <nav
                aria-label="منوی پایین"
                className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0d0b17]/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-1.5 backdrop-blur lg:hidden"
              >
                <div className="mx-auto grid max-w-lg grid-cols-5 items-end gap-1">
                  <ProfileBottomButton />

                  <Link
                    to="/my-servers"
                    className={`${navBtnBase} ${isMyServers ? `${navBtnActive} bg-white/5` : navBtnIdle}`}
                  >
                    <Server className={`size-6 stroke-[1.75] ${isMyServers ? "text-violet-400" : ""}`} />
                    <span className="truncate">سرورهای من</span>
                  </Link>

                  <Link
                    to="/market"
                    className="relative -mt-7 flex flex-col items-center gap-1"
                  >
                    <span
                      style={{ clipPath: OCTAGON }}
                      className="flex size-14 items-center justify-center bg-gradient-to-br from-cyan-400 via-teal-400 to-violet-600 text-[#090714] shadow-[0_0_24px_rgba(69,227,209,0.45)]"
                    >
                      <Store className="size-6 stroke-[2.2]" />
                    </span>
                    <span className="text-[10px] font-black text-cyan-300">
                      شاپ مارکت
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
              </nav>
            )}
          </div>
        </MarketProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
