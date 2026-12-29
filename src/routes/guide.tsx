import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HelpCircle, ShieldCheck, ShoppingBag } from "lucide-react";

import { PageHeader, Panel } from "@/components/panel";
import { fa } from "@/lib/format";
import { faqs, tradeSteps } from "@/lib/market-data";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "آموزش خرید اسکین و پیدا کردن Trade URL | Iran Gaming" },
      {
        name: "description",
        content:
          "راهنمای گام‌به‌گام عمومی کردن Inventory استیم، گرفتن لینک ترید و سوالات متداول بازار Iran Gaming.",
      },
      { property: "og:title", content: "آموزش کامل بازار | Iran Gaming" },
      {
        property: "og:description",
        content: "نحوه گرفتن Trade URL، ارسال آنی و پاسخ به سوالات متداول.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: GuidePage,
});

function GuidePage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="آموزش خرید و دریافت آیتم"
        sub="راهنمای قدم‌به‌قدم برای آماده کردن حساب استیم و ثبت Trade URL"
        action={
          <Link
            to="/market"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
          >
            <ShoppingBag className="size-4" />
            رفتن به بازار
          </Link>
        }
      />

      <Panel title="مراحل دریافت Trade URL در استیم">
        <div className="grid gap-3 sm:grid-cols-2">
          {tradeSteps.map((s) => (
            <div
              key={s.step}
              className="flex gap-3 rounded-xl border bg-background/50 p-4"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/15 font-display text-lg text-primary">
                {fa(s.step)}
              </span>
              <div>
                <h3 className="text-sm font-bold">{s.title}</h3>
                <p className="mt-1 text-xs leading-6 text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-primary/30 bg-primary/5 p-3.5 text-xs leading-6">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
          <p>
            برای امنیت حساب، هرگز رمز عبور یا کد Steam Guard خود را برای هیچ‌کس
            نفرستید. برای دریافت آیتم فقط <strong>Trade URL</strong> لازم است.
          </p>
        </div>
      </Panel>

      <Panel title="سوالات متداول">
        <div className="space-y-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-xl border bg-background/50 p-4 open:border-primary/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold">
                <span className="inline-flex items-center gap-2">
                  <HelpCircle className="size-4 shrink-0 text-primary" />
                  {item.q}
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-open:-rotate-90" />
              </summary>
              <p className="mt-2.5 pr-6 text-xs leading-6 text-muted-foreground">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Panel>
    </div>
  );
}
