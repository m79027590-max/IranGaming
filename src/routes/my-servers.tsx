import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Bot, LogIn, Plus, RefreshCw, Server } from "lucide-react";
import { useAuthModal } from "../components/auth-modal";

export const Route = createFileRoute("/my-servers")({
  head: () => ({
    meta: [
      { title: "سرورهای من | Iran Gaming" },
      { name: "description", content: "مدیریت و مشاهده وضعیت سرورهای فعال شما در Iran Gaming" },
    ],
  }),
  component: MyServersPage,
});

function MyServersPage() {
  const { openAuth } = useAuthModal();

  return (
    <div className="space-y-5 pb-24">
      <section className="rounded-2xl border border-white/10 bg-[#121526] p-5 text-center">
        <h1 className="text-xl font-black text-white">سرورهای من</h1>
        <p className="mt-1 text-xs leading-6 text-slate-400">
          وضعیت، زمان پایان و مدیریت همه سرورهای شما در یک صفحه
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={openAuth}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-violet-500"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            بروزرسانی
          </button>
          <Link
            to="/servers"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
          >
            <Plus className="h-3.5 w-3.5" />
            خرید سرور
          </Link>
          <button
            type="button"
            onClick={openAuth}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
          >
            <Bot className="h-3.5 w-3.5 text-indigo-400" />
            ربات دیسکورد
          </button>
          <Link
            to="/guide"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
          >
            <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
            آموزش
          </Link>
        </div>
      </section>

      {/* حالت بدون ورود */}
      <section className="rounded-2xl border border-dashed border-white/15 bg-[#0e1120] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-300">
          <Server className="h-6 w-6" />
        </div>
        <h2 className="mt-3 text-base font-bold text-white">
          برای دیدن سرورها وارد شوید
        </h2>
        <p className="mt-1 text-xs leading-6 text-slate-400">
          پس از ورود به حساب کاربری، لیست سرورهای فعال و دکمه‌های مدیریت اینجا نمایش داده می‌شوند.
        </p>
        <button
          type="button"
          onClick={openAuth}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-l from-violet-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold text-white hover:opacity-90"
        >
          <LogIn className="h-4 w-4" />
          ورود / ثبت‌نام
        </button>
      </section>
    </div>
  );
}
