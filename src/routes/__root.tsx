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
  Bot,
  Crown,
  LogIn,
  Server,
  ServerCog,
  Store,
  User,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { AuthProvider, useAuthModal } from "../components/auth-modal";
import { MarketProvider } from "../components/market-store";

const OCTAGON =
  "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)";

const BUTTON_CLIP =
  "polygon(14px 0%, 100% 0%, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0% 100%, 0% 14px)";

const SOCIAL_CLIP = "polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)";

type Slide = {
  id: string;
  titleBefore: string;
  highlight: string;
  titleAfter: string;
  subtitle: string;
  cta: string;
  to: "/market" | "/guide" | "/servers";
};

const SLIDES: Slide[] = [
  {
    id: "ai",
    titleBefore: "سؤالی داری؟ از ",
    highlight: "IranAI",
    titleAfter: " بپرس!",
    subtitle:
      "درباره CS2، سرورها و بازار استیم بپرس و برای حل مشکلت قدم‌به‌قدم راهنمایی بگیر.",
    cta: "گفتگو با IranAI",
    to: "/guide",
  },
  {
    id: "market",
    titleBefore: "خرید سریع در ",
    highlight: "استیم مارکت",
    titleAfter: "",
    subtitle:
      "اسکین‌های CS2 با تحویل آنی، فیلتر سایش و قیمت لحظه‌ای به تومان.",
    cta: "ورود به مارکت",
    to: "/market",
  },
  {
    id: "servers",
    titleBefore: "مدیریت و بازی در ",
    highlight: "سرورها",
    titleAfter: "",
    subtitle:
      "پینگ پایین، تنظیمات آماده و پشتیبانی سریع برای تیم و پلیرهای ایرانی.",
    cta: "مشاهده سرورها",
    to: "/servers",
  },
];

// فعلاً همه‌ی لینک‌ها خالی هستند؛ هر زمان خواستی آدرس را در href بگذار
const SOCIALS: {
  name: string;
  href: string;
  bg: string;
  border: string;
  color: string;
  icon: ReactNode;
}[] = [
  {
    name: "Discord",
    href: "",
    bg: "from-[#221f3a] to-[#171429]",
    border: "bg-[#6b76ff]",
    color: "text-[#808aff]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "",
    bg: "from-[#351829] to-[#1f101d]",
    border: "bg-[#e1306c]",
    color: "text-[#ff3f81]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5 shrink-0"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "",
    bg: "from-[#122638] to-[#0f1726]",
    border: "bg-[#2aa8e0]",
    color: "text-[#38bdf8]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "",
    bg: "from-[#3a161b] to-[#210d11]",
    border: "bg-[#ff2b2b]",
    color: "text-[#ff4747]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Rubika",
    href: "",
    bg: "from-[#2d1a3d] to-[#1a1026]",
    border: "bg-[#a855f7]",
    color: "text-[#c084fc]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="size-5 shrink-0">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M9 17V7h4.2a2.8 2.8 0 0 1 0 5.6H9m3.6 0L15.8 17"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "Aparat",
    href: "",
    bg: "from-[#3b1526] to-[#200d17]",
    border: "bg-[#ed145b]",
    color: "text-[#ff3f7f]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-3.2 5.4a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zm0 6.2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zm6.4 0a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zm0-6.2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z" />
      </svg>
    ),
  },
];

function TopBanner() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index] ?? SLIDES[0]!;

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      aria-label="بنر Iran Gaming"
      className="relative overflow-hidden border-b border-white/10 bg-[#070713]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 28% 22%, rgba(99, 60, 255, 0.36), transparent 55%), radial-gradient(circle at 75% 75%, rgba(56, 189, 248, 0.22), transparent 52%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-6 pb-3 sm:px-6 sm:pt-8">
        <div className="text-center">
          <h2 className="text-xl font-black tracking-tight text-white sm:text-3xl">
            {slide.titleBefore}
            <span className="relative inline-block text-cyan-300">
              {slide.highlight}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-1 h-1 rounded-full bg-gradient-to-l from-cyan-300 via-sky-400 to-violet-500 opacity-90"
              />
            </span>
            {slide.titleAfter}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-slate-200 sm:text-sm">
            {slide.subtitle}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="relative grid size-24 shrink-0 place-items-center sm:size-28">
            <span
              aria-hidden
              className="absolute inset-2 rounded-full bg-violet-500/35 blur-2xl"
            />
            <span className="relative grid size-16 place-items-center rounded-2xl border-2 border-cyan-300/70 bg-gradient-to-b from-[#2b2266] to-[#171238] shadow-[0_0_24px_rgba(99,102,241,0.55)] sm:size-20">
              <Bot className="size-9 text-cyan-200 sm:size-11" />
            </span>
          </div>

          <Link
            to={slide.to}
            className="group relative inline-flex shrink-0 items-center justify-center"
          >
            <span
              className="relative inline-flex items-center gap-2 bg-gradient-to-b from-cyan-300 to-sky-400 px-5 py-3 text-sm font-black text-[#07111f] shadow-[0_4px_0_#1d4ed8,0_10px_24px_rgba(56,189,248,0.35)] transition-transform group-active:translate-y-0.5 sm:px-7 sm:text-base"
              style={{ clipPath: BUTTON_CLIP }}
            >
              <Bot className="size-5 shrink-0" />
              <span>{slide.cta}</span>
            </span>
          </Link>
        </div>

        <div
          className="mt-4 flex items-center justify-center gap-1.5"
          role="tablist"
          aria-label="اسلایدهای بنر"
        >
          {SLIDES.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`اسلاید ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  active ? "w-7 bg-cyan-300" : "w-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* نوار ۶ دکمه‌ی شبکه‌های اجتماعی */}
      <div className="relative mx-auto max-w-7xl px-2 sm:px-4">
        <div
          className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2"
          dir="rtl"
        >
          {SOCIALS.map((social) => {
            const className = `group relative flex items-center justify-center gap-1.5 overflow-hidden bg-gradient-to-b ${social.bg} px-2 py-2.5 text-xs font-bold text-white transition-transform hover:brightness-110 sm:py-3 sm:text-sm`;
            const content = (
              <>
                <span className={social.color}>{social.icon}</span>
                <span className="truncate">{social.name}</span>
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0 h-[3px] ${social.border}`}
                />
              </>
            );

            if (!social.href) {
              return (
                <button
                  key={social.name}
                  type="button"
                  dir="ltr"
                  onClick={() =>
                    alert(`لینک ${social.name} به‌زودی اضافه می‌شود.`)
                  }
                  className={className}
                  style={{ clipPath: SOCIAL_CLIP }}
                >
                  {content}
                </button>
              );
            }

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                dir="ltr"
                className={className}
                style={{ clipPath: SOCIAL_CLIP }}
              >
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const navBtnBase =
  "flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[11px] transition-colors";

const navBtnActive =
  "bg-[#171222] text-white [&_svg]:text-violet-400 font-bold";

const navBtnIdle =
  "text-slate-400 active:bg-[#171222] active:text-white active:[&_svg]:text-violet-400";

function HeaderLoginButton() {
  const { openAuth } = useAuthModal();
  return (
    <button
      type="button"
      onClick={openAuth}
      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-violet-600 to-fuchsia-600 px-3.5 py-2 text-xs font-bold text-white shadow-[0_4px_16px_rgba(139,92,246,0.35)] transition hover:brightness-110 active:scale-95 sm:text-sm"
    >
      <LogIn className="size-4 shrink-0" />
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

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Iran Gaming | مارکت اسکین و پنل مدیریت" },
      {
        name: "description",
        content: "مارکت اسکین CS2، راهنمای خرید و ترید، و پنل مدیریت Iran Gaming",
      },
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
        href: "https://fonts.googleapis.com/css2?family=Lalezar&family=Vazirmatn:wght@400;500;700;900&display=swap",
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
      <body className="min-h-screen bg-background text-foreground">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const isMarket = pathname.startsWith("/market");
  const isMyServers = pathname.startsWith("/my-servers");
  const isVip = pathname.startsWith("/vip");
  const isServers = pathname === "/servers" || pathname.startsWith("/servers/");
  const showTopBanner = !pathname.startsWith("/profile");

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MarketProvider>
          <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
              <Link to="/market" className="text-lg font-bold text-primary">
                Iran Gaming
              </Link>

              <nav className="hidden items-center gap-5 text-sm lg:flex">
                <Link
                  to="/market"
                  className={isMarket ? "font-bold text-primary" : "hover:text-primary"}
                >
                  استیم مارکت
                </Link>
                <Link
                  to="/servers"
                  className={isServers ? "font-bold text-primary" : "hover:text-primary"}
                >
                  سرور ها
                </Link>
                <Link
                  to="/my-servers"
                  className={isMyServers ? "font-bold text-primary" : "hover:text-primary"}
                >
                  سرورهای من
                </Link>
                <Link
                  to="/vip"
                  className={isVip ? "font-bold text-primary" : "hover:text-primary"}
                >
                  اشتراک VIP
                </Link>
                <Link to="/guide" className="hover:text-primary">
                  آموزش
                </Link>
                <Link to="/admin" className="hover:text-primary">
                  مدیریت
                </Link>
              </nav>

              <HeaderLoginButton />
            </div>
          </header>

          {showTopBanner && <TopBanner />}

          <main className="mx-auto max-w-7xl px-4 py-6 pb-28 lg:pb-6">
            <Outlet />
          </main>

          {/* منوی پایین صفحه — فقط برای گوشی و تبلت، و در /market مخفی می‌شود تا با زیرمنوی مارکت تداخل نداشته باشد */}
          {!isMarket && (
            <nav
              aria-label="منوی پایین"
              dir="rtl"
              className="fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] lg:hidden"
            >
              <div className="relative border-t border-white/15 bg-gradient-to-b from-[#1c1824] to-[#120f18] px-1 pt-1.5 pb-2 shadow-[0_-8px_30px_rgba(0,0,0,0.45)]">
                <div className="grid grid-cols-5 items-end gap-0.5">
                  {/* ۱. راست‌ترین: پروفایل */}
                  <ProfileBottomButton />

                  {/* ۲. سرورهای من */}
                  <Link
                    to="/my-servers"
                    className={`${navBtnBase} ${isMyServers ? navBtnActive : navBtnIdle}`}
                  >
                    <Server className="size-6 stroke-[1.75]" />
                    <span className="truncate">سرورهای من</span>
                  </Link>

                  {/* ۳. وسط (برجسته): استیم مارکت */}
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

                  {/* ۴. اشتراک VIP */}
                  <Link
                    to="/vip"
                    className={`${navBtnBase} ${isVip ? navBtnActive : navBtnIdle}`}
                  >
                    <Crown className="size-6 stroke-[1.75]" />
                    <span className="truncate">اشتراک VIP</span>
                  </Link>

                  {/* ۵. چپ‌ترین: سرور ها */}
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
