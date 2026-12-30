import {
  Check,
  ChevronLeft,
  FileText,
  KeyRound,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type AuthModalContextValue = {
  isOpen: boolean;
  openAuth: () => void;
  closeAuth: () => void;
};

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) {
    throw new Error("useAuthModal must be used inside AuthProvider");
  }
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <AuthModalContext.Provider
      value={{
        isOpen,
        openAuth: () => setIsOpen(true),
        closeAuth: () => setIsOpen(false),
      }}
    >
      {children}
      {isOpen && <AuthModal onClose={() => setIsOpen(false)} />}
    </AuthModalContext.Provider>
  );
}

function SteamIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-7">
      <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658a3.387 3.387 0 0 1 1.912-.59c.064 0 .127.002.19.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z" />
    </svg>
  );
}

function QrScanIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
    >
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path d="M7 12h10" />
    </svg>
  );
}

function AuthModal({ onClose }: { onClose: () => void }) {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleMethod = (name: string) => {
    if (!acceptedTerms) {
      setNotice("اول قوانین و مقررات را مطالعه و تأیید کنید.");
      return;
    }
    setNotice(`ورود با ${name} به‌زودی فعال می‌شود (نیاز به اتصال بک‌اند).`);
  };

  return (
    <div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label="ورود و ثبت‌نام"
      className="fixed inset-0 z-50 flex flex-col bg-[#12101a] text-white"
    >
      {/* هدر بالا با لوگو و دکمه بستن */}
      <div className="relative flex items-center justify-center border-b border-white/10 bg-gradient-to-b from-[#1d172c] to-[#14111e] px-4 py-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute top-4 left-4 grid size-9 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="size-5" />
        </button>

        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-full border-2 border-fuchsia-400/70 bg-[#1a1230] shadow-[0_0_24px_rgba(192,132,252,0.5)]">
            <ShieldCheck className="size-6 text-cyan-300" />
          </span>
          <span
            dir="ltr"
            className="text-xl font-black tracking-[0.14em] text-white"
          >
            IRAN GAMING
          </span>
        </div>
      </div>

      {/* محتوای اصلی */}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col overflow-y-auto px-4 pt-6 pb-8">
        {/* تیتر ورود / ثبت‌نام */}
        <div className="flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#241d3c] text-violet-300">
            <KeyRound className="size-6" />
          </span>
          <div>
            <h2 className="text-xl font-black text-white">ورود/ثبت نام</h2>
            <p className="mt-0.5 text-xs text-slate-400">
              یکی از روش‌های زیر را انتخاب کنید.
            </p>
          </div>
        </div>

        {/* پیام راهنما */}
        {notice && (
          <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
            {notice}
          </div>
        )}

        {/* کارت‌های روش ورود */}
        <div className="mt-6 space-y-3">
          {/* ۱. ورود با استیم */}
          <button
            type="button"
            onClick={() => handleMethod("استیم")}
            className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-[#1a1726] p-3.5 text-right transition-colors hover:border-white/25 hover:bg-[#221e31]"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-slate-200">
              <SteamIcon />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-white">
                ثبت نام/ورود با استیم
              </span>
              <span className="mt-0.5 block text-xs text-slate-400">
                با حساب استیم خودتان وارد شوید
              </span>
            </span>
            <ChevronLeft className="size-5 shrink-0 text-slate-500" />
          </button>

          {/* ۲. ورود با شماره همراه */}
          <button
            type="button"
            onClick={() => handleMethod("شماره همراه")}
            className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-[#1a1726] p-3.5 text-right transition-colors hover:border-cyan-400/30 hover:bg-[#221e31]"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-cyan-500/15 text-cyan-300">
              <Phone className="size-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-white">
                ورود با شماره همراه
              </span>
              <span className="mt-0.5 block text-xs text-slate-400">
                دریافت کد تایید با پیامک
              </span>
            </span>
            <ChevronLeft className="size-5 shrink-0 text-slate-500" />
          </button>

          {/* ۳. ورود با اسکن QR */}
          <button
            type="button"
            onClick={() => handleMethod("اسکن QR")}
            className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-[#1a1726] p-3.5 text-right transition-colors hover:border-violet-400/30 hover:bg-[#221e31]"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
              <QrScanIcon />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-white">
                ورود با اسکن QR
              </span>
              <span className="mt-0.5 block text-xs text-slate-400">
                با دستگاهی که وارد حساب شده است
              </span>
            </span>
            <ChevronLeft className="size-5 shrink-0 text-slate-500" />
          </button>
        </div>

        {/* کارت تأیید قوانین */}
        <button
          type="button"
          onClick={() => setShowTerms((v) => !v)}
          className={`mt-6 flex w-full items-center gap-3 rounded-2xl border p-4 text-right transition-colors ${
            acceptedTerms
              ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
              : "border-amber-400/40 bg-[#2a1f16] text-amber-300 hover:bg-[#33261b]"
          }`}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-black/20">
            {acceptedTerms ? (
              <Check className="size-5" />
            ) : (
              <FileText className="size-5" />
            )}
          </span>
          <span className="min-w-0 flex-1 text-sm font-bold leading-6">
            {acceptedTerms
              ? "قوانین و مقررات تأیید شد"
              : "برای ادامه، قوانین و مقررات را مطالعه و تایید کنید"}
          </span>
          <ChevronLeft className="size-5 shrink-0 opacity-75" />
        </button>

        {/* متن قوانین قابل باز شدن */}
        {showTerms && (
          <div className="mt-3 space-y-3 rounded-2xl border border-white/10 bg-[#1a1726] p-4 text-xs leading-6 text-slate-300">
            <p>
              با ورود به <strong>Iran Gaming</strong> می‌پذیرید که اطلاعات حساب و
              لینک ترید خود را صحیح وارد کنید و از انجام هرگونه فعالیت خلاف
              قوانین استیم یا سایت خودداری نمایید.
            </p>
            <button
              type="button"
              onClick={() => {
                setAcceptedTerms(true);
                setShowTerms(false);
                setNotice(null);
              }}
              className="w-full rounded-xl bg-amber-400 py-2.5 text-xs font-black text-[#12101a] transition-opacity hover:opacity-90"
            >
              مطالعه کردم و تأیید می‌کنم
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
