import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  Cpu,
  Gamepad2,
  Shield,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useAuthModal } from "../components/auth-modal";

export const Route = createFileRoute("/servers")({
  head: () => ({
    meta: [
      { title: "خرید سرور CS2 | Iran Gaming" },
      { name: "description", content: "مقایسه پلن‌ها و خرید سرور اختصاصی CS2 با تحویل آنی در Iran Gaming" },
    ],
  }),
  component: ServersPage,
});

const PLANS = [
  {
    id: "dm",
    title: "Deathmatch FFA",
    desc: "نبرد آزاد با ریسپاون سریع برای تمرین ایم",
    slots: 18,
    price: 1182940,
    tag: "محبوب",
  },
  {
    id: "retakes",
    title: "Retakes",
    desc: "تمرین حمله و دفاع سایت با راندهای کوتاه",
    slots: 10,
    price: 856900,
  },
  {
    id: "arena",
    title: "1v1 Arena",
    desc: "دوئل‌های همزمان در آرناهای اختصاصی",
    slots: 16,
    price: 1182940,
  },
  {
    id: "faceit",
    title: "FACEIT Simple",
    desc: "گرامیگرین و راند چاقو برای انتخاب سمت شروع",
    slots: 10,
    price: 856900,
  },
  {
    id: "surf",
    title: "Surf",
    desc: "مپ‌های سرف ورک‌شاپ همراه با تایمر",
    slots: 24,
    price: 1400300,
  },
  {
    id: "prop",
    title: "Prop Hunt",
    desc: "سرگرمی و قایم‌باشک همراه با میزبان",
    slots: 16,
    price: 945580,
  },
  {
    id: "public-s",
    title: "پابلیک (کژوال) کوچک",
    desc: "بازی دوستانه با جمع کوچک",
    slots: 16,
    price: 885000,
  },
  {
    id: "public-l",
    title: "پابلیک (کژوال) بزرگ",
    desc: "برای جمع‌های شلوغ‌تر و کلن‌ها",
    slots: 24,
    price: 1290000,
  },
];

const formatPrice = (n: number) => n.toLocaleString("fa-IR");

function ServersPage() {
  const { openAuth } = useAuthModal();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="space-y-6 pb-24">
      {/* هدر معرفی */}
      <section className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#1b1530] via-[#121324] to-[#0e1422] p-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          تحویل آنی سرور
        </div>
        <h1 className="mt-3 text-xl font-black text-white">خرید سرور CS2</h1>
        <p className="mt-1.5 text-sm leading-6 text-slate-300">
          سرور اختصاصی خود را در چند ثانیه با پینگ پایین، آنتی‌دیداس و پنل مدیریت حرفه‌ای راه‌اندازی کنید.
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-slate-200">
            <Zap className="h-3.5 w-3.5 text-cyan-400" />
            پینگ پایین
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-slate-200">
            <Shield className="h-3.5 w-3.5 text-violet-400" />
            فایروال DDoS
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-slate-200">
            <Cpu className="h-3.5 w-3.5 text-emerald-400" />
            پنل مدیریت اختصاصی
          </span>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={openAuth}
            className="flex-1 rounded-xl bg-gradient-to-l from-violet-600 to-fuchsia-600 px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
          >
            سفارش سرور جدید
          </button>
          <Link
            to="/guide"
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-bold text-slate-200 hover:bg-white/10"
          >
            راهنما
          </Link>
        </div>
      </section>

      {/* پیش‌نمایش پنل مدیریت */}
      <section className="rounded-2xl border border-white/10 bg-[#121526] p-4">
        <h2 className="text-base font-bold text-white">پنل مدیریت را قبل از خرید ببینید</h2>
        <p className="mt-1 text-xs leading-6 text-slate-400">
          تغییر مپ، مدیریت ادمین‌ها، نصب پلاگین و مشاهده وضعیت آنلاین سرور همه در یک داشبورد.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-200">
          <div className="flex items-center gap-1.5 rounded-xl bg-white/5 p-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            روشن/خاموش و ری‌استارت
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-white/5 p-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            نصب سریع پلاگین‌ها
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-white/5 p-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            تنظیم مود و مپ‌ها
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-white/5 p-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            بکاپ و مانیتورینگ
          </div>
        </div>
      </section>

      {/* لیست پلن‌ها (۲ ستونه در موبایل) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white">مقایسه پلن‌ها و قیمت CS2</h2>
          <span className="text-xs text-slate-400">یک ماهه</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {PLANS.map((plan) => {
            const active = selectedId === plan.id;
            return (
              <div
                key={plan.id}
                onClick={() => setSelectedId(plan.id)}
                className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-3.5 transition ${
                  active
                    ? "border-violet-500 bg-violet-500/10"
                    : "border-white/10 bg-[#121526] hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-300">
                      <Users className="h-3 w-3" />
                      {plan.slots} اسلات
                    </span>
                    {plan.tag && (
                      <span className="rounded-md bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                        {plan.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 flex items-center gap-1.5 text-sm font-black text-white">
                    <Gamepad2 className="h-4 w-4 shrink-0 text-violet-400" />
                    <span className="truncate">{plan.title}</span>
                  </h3>
                  <p className="mt-1.5 text-[11px] leading-5 text-slate-400">
                    {plan.desc}
                  </p>
                </div>

                <div className="mt-3 border-t border-white/10 pt-2.5">
                  <div className="text-sm font-black text-white">
                    {formatPrice(plan.price)}{" "}
                    <span className="text-[10px] font-normal text-slate-400">تومان / ماه</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openAuth();
                    }}
                    className="mt-2 w-full rounded-lg bg-violet-600 py-1.5 text-xs font-bold text-white hover:bg-violet-500"
                  >
                    انتخاب پلن
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
