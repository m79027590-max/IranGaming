import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Search, Terminal } from "lucide-react";
import { useMemo, useState } from "react";
import { faqs as marketFaqs, tradeSteps } from "../lib/market-data";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "راهنمای سرور و کامندها | Iran Gaming" },
      { name: "description", content: "آموزش اتصال به سرور، خرید اسکین، Trade URL و پاسخ سوالات متداول" },
    ],
  }),
  component: GuidePage,
});

const GUIDE_FAQS = [
  { cat: "server", q: "چطور به سرور CS2 وصل شوم؟", a: "کنسول بازی را باز کنید و دستور connect IP:PORT سرور را وارد نمایید." },
  { cat: "server", q: "چرا با وجود خالی بودن سرور نمی‌توانم وارد شوم؟", a: "ممکن است سرور در حال تغییر مپ یا آپدیت باشد. یک دقیقه صبر کرده و دوباره تلاش کنید." },
  { cat: "server", q: "چطور پلاگین یا مود سرور را عوض کنم؟", a: "از پنل مدیریت سرور وارد بخش تنظیمات مود و پلاگین‌ها شوید و تغییرات را ذخیره کنید." },
  { cat: "vip", q: "اشتراک VIP چه زمانی فعال می‌شود؟", a: "پس از ثبت سفارش موفق، با اولین تغییر مپ روی سرور موردنظر فعال می‌شود." },
  ...marketFaqs.map((f) => ({ cat: "market", q: f.q, a: f.a })),
];

const CATS = [
  { key: "all", label: "همه" },
  { key: "server", label: "کامندها و سرور" },
  { key: "market", label: "مارکت و ترید" },
  { key: "vip", label: "VIP و رنک" },
];

const QUICK_CMDS = [
  { label: "وصل شدن به سرور", cmd: "connect IP:PORT" },
  { label: "مود و تنظیمات فعال", cmd: "!lm / !s" },
  { label: "آماده شدن بازیکن‌ها", cmd: "!ready" },
  { label: "تغییر مپ", cmd: "!map de_dust2" },
];

function GuidePage() {
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return GUIDE_FAQS.filter((f) => {
      if (cat !== "all" && f.cat !== cat) return false;
      if (s && !f.q.toLowerCase().includes(s) && !f.a.toLowerCase().includes(s)) return false;
      return true;
    });
  }, [cat, q]);

  return (
    <div className="space-y-5 pb-24">
      <section className="rounded-2xl border border-white/10 bg-[#121526] p-5 text-center">
        <h1 className="text-xl font-black text-white">راهنمای سرور و کامندها</h1>
        <p className="mt-1.5 text-xs leading-6 text-slate-400">
          اتصال به سرور، اجرای بازی، کامندهای چت و پاسخ مشکلات رایج، همه در یک جا.
        </p>

        {/* شروع سریع */}
        <div className="mt-4 rounded-xl border border-white/10 bg-[#0b0e1a] p-3 text-right">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-cyan-300">
            <Terminal className="h-4 w-4" />
            شروع سریع
          </div>
          <div className="space-y-1.5">
            {QUICK_CMDS.map((item) => (
              <div
                key={item.cmd}
                className="flex items-center justify-between gap-2 rounded-lg bg-white/5 px-2.5 py-2 text-[11px]"
              >
                <span className="text-slate-300">{item.label}</span>
                <code dir="ltr" className="font-mono font-bold text-emerald-300">
                  {item.cmd}
                </code>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* مراحل دریافت آیتم */}
      <section className="rounded-2xl border border-white/10 bg-[#121526] p-4">
        <h2 className="text-sm font-black text-white">مراحل دریافت آیتم و Trade URL</h2>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {tradeSteps.map((s) => (
            <div key={s.step} className="rounded-xl bg-white/5 p-3">
              <div className="text-xs font-bold text-violet-300">
                مرحله {s.step}: {s.title}
              </div>
              <p className="mt-1 text-[11px] leading-5 text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* جست‌وجو و دسته‌بندی */}
      <section className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو در راهنما..."
            className="w-full rounded-xl border border-white/10 bg-[#121526] py-2.5 pl-3 pr-9 text-xs text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATS.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => setCat(c.key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                cat === c.key ? "bg-violet-600 text-white" : "bg-white/5 text-slate-300"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* لیست آکاردئونی */}
        <div className="space-y-2">
          {list.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="rounded-xl border border-white/10 bg-[#121526]">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-2 p-3.5 text-right text-xs font-bold text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-white/10 px-3.5 py-3 text-xs leading-6 text-slate-300">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
