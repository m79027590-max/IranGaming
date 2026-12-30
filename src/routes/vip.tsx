import { createFileRoute } from "@tanstack/react-router";
import { Crown, Info, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useState } from "react";
import { useAuthModal } from "../components/auth-modal";

export const Route = createFileRoute("/vip")({
  head: () => ({
    meta: [
      { title: "خرید اشتراک VIP | Iran Gaming" },
      { name: "description", content: "خرید اشتراک VIP سرورهای CS2 با امکانات اختصاصی در Iran Gaming" },
    ],
  }),
  component: VipPage,
});

const LEVELS = [
  { level: 0, label: "بدون ارتقا", price: 0 },
  { level: 2, label: "لول ۲", price: 45000 },
  { level: 3, label: "لول ۳", price: 90000 },
  { level: 4, label: "لول ۴", price: 140000 },
  { level: 5, label: "لول ۵", price: 195000 },
  { level: 6, label: "لول ۶", price: 240000 },
  { level: 7, label: "لول ۷", price: 285000 },
  { level: 8, label: "لول ۸", price: 325000 },
  { level: 9, label: "لول ۹", price: 370000 },
  { level: 10, label: "لول ۱۰", price: 415000 },
];

const SERVER_GROUPS = [
  { id: "aim", name: "Aim / Awp", addr: "sv1.irangaming.example:27015" },
  { id: "pub1", name: "Public #1", addr: "sv2.irangaming.example:27016" },
  { id: "pub2", name: "Public #2", addr: "sv3.irangaming.example:27017" },
  { id: "pub3", name: "Public #3", addr: "sv4.irangaming.example:27018" },
];

const formatPrice = (n: number) => n.toLocaleString("fa-IR");

function VipPage() {
  const { openAuth } = useAuthModal();
  const [selectedServer, setSelectedServer] = useState(SERVER_GROUPS[0]!.id);
  const [selectedLevel, setSelectedLevel] = useState(2);

  const currentLevel = LEVELS.find((l) => l.level === selectedLevel) ?? LEVELS[0]!;

  return (
    <div className="space-y-5 pb-24">
      {/* هدر */}
      <section className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#23153a] via-[#121526] to-[#0f1629] p-5">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">
          <Crown className="h-3.5 w-3.5" />
          اشتراک VIP
        </div>
        <h1 className="mt-3 text-xl font-black text-white">خرید اشتراک VIP سرورها</h1>
        <p className="mt-1.5 text-xs leading-6 text-slate-300">
          ورود حتی با ظرفیت پر، XP چندبرابر، منوی اسلحه، رنگ چت و اسموک رنگی روی سرورهای منتخب Iran Gaming.
        </p>

        <div className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs leading-5 text-emerald-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <span>پس از پرداخت موفق، اشتراک VIP شما با تغییر بعدی مپ روی سرور فعال می‌شود.</span>
        </div>
      </section>

      {/* انتخاب سرور */}
      <section className="rounded-2xl border border-white/10 bg-[#121526] p-4">
        <h2 className="text-sm font-bold text-white">انتخاب سرور</h2>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {SERVER_GROUPS.map((srv) => {
            const active = selectedServer === srv.id;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => setSelectedServer(srv.id)}
                className={`rounded-xl border p-3 text-right transition ${
                  active
                    ? "border-violet-500 bg-violet-500/15 text-white"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25"
                }`}
              >
                <div className="text-xs font-bold">{srv.name}</div>
                <div dir="ltr" className="mt-1 truncate text-[10px] text-slate-400">
                  {srv.addr}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* انتخاب لول */}
      <section className="rounded-2xl border border-white/10 bg-[#121526] p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white">انتخاب سطح (لول)</h2>
          <span className="text-xs font-bold text-violet-300">
            {currentLevel.label}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {LEVELS.map((item) => {
            const active = selectedLevel === item.level;
            return (
              <button
                key={item.level}
                type="button"
                onClick={() => setSelectedLevel(item.level)}
                className={`rounded-xl border px-2 py-2.5 text-center transition ${
                  active
                    ? "border-cyan-400 bg-cyan-400/15 text-white"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25"
                }`}
              >
                <div className="text-xs font-bold">{item.label}</div>
                <div className="mt-1 text-[10px] text-slate-400">
                  {item.price === 0 ? "پایه" : `${formatPrice(item.price)} ت`}
                </div>
              </button>
            );
          })}
        </div>

        {/* امکانات نمونه */}
        <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 py-1 text-emerald-300">
            <Zap className="h-3.5 w-3.5" />
            XPBoost: {selectedLevel >= 5 ? "3x" : "2x"}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-violet-500/15 px-2.5 py-1 text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            Free Flashbang & Nade
          </span>
          {selectedLevel >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 px-2.5 py-1 text-cyan-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Free HealthShot
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={openAuth}
          className="mt-4 w-full rounded-xl bg-gradient-to-l from-violet-600 to-fuchsia-600 py-3 text-sm font-bold text-white hover:opacity-90"
        >
          {currentLevel.price === 0
            ? "ادامه و فعال‌سازی VIP"
            : `خرید VIP (${formatPrice(currentLevel.price)} تومان)`}
        </button>
      </section>
    </div>
  );
}
