import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { BookOpen, Settings, Store } from "lucide-react";
import type { ReactNode } from "react";

import appCss from "../styles.css?url";
import { MarketProvider } from "../components/market-store";

const OCTAGON =
  "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)";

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

  return (
    <QueryClientProvider client={queryClient}>
      <MarketProvider>
        <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
            <Link to="/market" className="text-lg font-bold text-primary">
              Iran Gaming
            </Link>
            <nav className="hidden items-center gap-4 text-sm lg:flex">
              <Link to="/market" className="hover:text-primary">
                مارکت
              </Link>
              <Link to="/guide" className="hover:text-primary">
                آموزش
              </Link>
              <Link to="/admin" className="hover:text-primary">
                مدیریت
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 pb-28 lg:pb-6">
          <Outlet />
        </main>

        {/* منوی پایین صفحه — فقط برای گوشی و تبلت */}
        <nav
          aria-label="منوی پایین"
          dir="rtl"
          className="fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          <div className="relative border-t border-white/15 bg-gradient-to-b from-[#1c1824] to-[#120f18] px-2 pt-1.5 pb-2 shadow-[0_-8px_30px_rgba(0,0,0,0.45)]">
            <div className="grid grid-cols-3 items-end gap-1">
              <Link
                to="/guide"
                className="flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] text-slate-400 transition-colors"
                activeProps={{
                  className:
                    "bg-[#171222] text-white font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] [&_svg]:text-violet-400",
                }}
              >
                <BookOpen className="size-6 stroke-[1.75]" />
                <span>آموزش</span>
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
                  className="relative grid h-[58px] w-[58px] place-items-center bg-gradient-to-br from-cyan-300 via-sky-400 to-violet-600 p-[2.5px] shadow-[0_0_20px_rgba(56,189,248,0.45)] transition-transform group-active:scale-95"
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
                  مارکت
                </span>
              </Link>

              <Link
                to="/admin"
                className="flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] text-slate-400 transition-colors"
                activeProps={{
                  className:
                    "bg-[#171222] text-white font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] [&_svg]:text-violet-400",
                }}
              >
                <Settings className="size-6 stroke-[1.75]" />
                <span>مدیریت</span>
              </Link>
            </div>
          </div>
        </nav>
      </MarketProvider>
    </QueryClientProvider>
  );
}
