import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Clock,
  Crosshair,
  History,
  Link2,
  LogIn,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Tag,
  Trash2,
  Wallet,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useAuthModal } from "../components/auth-modal";
import { useMarket } from "../components/market-store";
import {
  discountPercent,
  rarityMeta,
  skinCategories,
  wears,
  type SkinCategory,
  type Wear,
} from "../lib/market-data";

export const Route = createFileRoute("/market")({
  head: () => ({
    meta: [
      { title: "استیم مارکت | Iran Gaming" },
      { name: "description", content: "خرید و فروش اسکین CS2 و آیتم‌های استیم با تحویل آنی در Iran Gaming" },
    ],
  }),
  component: MarketPage,
});

type MarketTab = "buy" | "sell" | "wallet" | "history" | "trade-url" | "cart";

const formatPrice = (n: number) => n.toLocaleString("fa-IR");

function MarketPage() {
  const { openAuth } = useAuthModal();
  const {
    items,
    orders,
    cart,
    cartCount,
    cartTotal,
    addToCart,
    changeQty,
    placeOrder,
  } = useMarket();

  const [tab, setTab] = useState<MarketTab>("buy");
  const [game, setGame] = useState<"cs2" | "dota2">("cs2");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SkinCategory | "all">("all");
  const [wear, setWear] = useState<Wear | "all">("all");
  const [instantOnly, setInstantOnly] = useState(false);
  const [statTrakOnly, setStatTrakOnly] = useState(false);

  const [customer, setCustomer] = useState("");
  const [tradeUrl, setTradeUrl] = useState("");
  const [orderMsg, setOrderMsg] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (category !== "all" && it.category !== category) return false;
      if (wear !== "all" && it.wear !== wear) return false;
      if (instantOnly && !it.instantDelivery) return false;
      if (statTrakOnly && !it.statTrak) return false;
      if (q) {
        const hay = `${it.weapon} ${it.name} ${it.faName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, query, category, wear, instantOnly, statTrakOnly]);

  const cartLines = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const item = items.find((i) => i.id === id);
          return item && qty > 0 ? { item, qty } : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
    [cart, items],
  );

  const handleCheckout = () => {
    if (!tradeUrl.trim()) {
      setOrderMsg("لطفاً لینک ترید استیم خود را وارد کنید.");
      return;
    }
    const created = placeOrder(customer, tradeUrl);
    if (created) {
      setOrderMsg(`سفارش ${created.id} ثبت شد (حالت نمایشی).`);
      setTab("history");
    }
  };

  return (
    <div className="space-y-4 pb-24">
      {/* هدر مارکت */}
      <section className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-[#1d1534] via-[#121426] to-[#0d1526] p-4">
        <h1 className="text-lg font-black text-white">خرید اسکین CS2 و آیتم‌های استیم</h1>
        <p className="mt-1 text-xs leading-5 text-slate-300">
          تحویل سریع، فیلتر حرفه‌ای و مشاهده وضعیت قفل ترید روی هر آیتم.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 px-2.5 py-1 font-bold text-cyan-300">
            <Zap className="h-3.5 w-3.5" />
            ارسال آنی
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-violet-500/15 px-2.5 py-1 font-bold text-violet-300">
            <Clock className="h-3.5 w-3.5" />
            پشتیبانی ۲۴/۷
          </span>
          <Link
            to="/guide"
            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-bold text-slate-200 hover:bg-white/10"
          >
            راهنمای خرید
          </Link>
        </div>
      </section>

      {/* تب خرید */}
      {tab === "buy" && (
        <div className="space-y-3">
          {/* جست‌وجو */}
          <div className="relative">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی سلاح یا طرح، مثلاً AK47 Redline"
              className="w-full rounded-xl border border-white/10 bg-[#121526] py-2.5 pl-3 pr-9 text-xs text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
            />
          </div>

          {/* انتخاب بازی CS2 / Dota 2 */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setGame("cs2")}
              className={`rounded-xl border py-2 text-xs font-black transition ${
                game === "cs2"
                  ? "border-amber-400/60 bg-amber-500/15 text-amber-300"
                  : "border-white/10 bg-[#121526] text-slate-400"
              }`}
            >
              CS2
            </button>
            <button
              type="button"
              onClick={() => setGame("dota2")}
              className={`rounded-xl border py-2 text-xs font-black transition ${
                game === "dota2"
                  ? "border-rose-400/60 bg-rose-500/15 text-rose-300"
                  : "border-white/10 bg-[#121526] text-slate-400"
              }`}
            >
              Dota 2
            </button>
          </div>

          {game === "dota2" ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#0e1120] p-8 text-center text-xs text-slate-400">
              بخش آیتم‌های Dota 2 به‌زودی اضافه می‌شود.
            </div>
          ) : (
            <>
              {/* فیلتر دسته‌بندی */}
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setCategory("all")}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold ${
                    category === "all"
                      ? "bg-violet-600 text-white"
                      : "bg-white/5 text-slate-300"
                  }`}
                >
                  همه
                </button>
                {skinCategories.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setCategory(c.key)}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold ${
                      category === c.key
                        ? "bg-violet-600 text-white"
                        : "bg-white/5 text-slate-300"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* فیلتر سریع وضعیت و wear */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setInstantOnly((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 font-bold ${
                    instantOnly
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-white/10 bg-white/5 text-slate-300"
                  }`}
                >
                  ارسال آنی
                </button>
                <button
                  type="button"
                  onClick={() => setStatTrakOnly((v) => !v)}
                  className={`rounded-lg border px-2.5 py-1 font-bold ${
                    statTrakOnly
                      ? "border-amber-400 bg-amber-400/15 text-amber-300"
                      : "border-white/10 bg-white/5 text-slate-300"
                  }`}
                >
                  StatTrak
                </button>
                <select
                  value={wear}
                  onChange={(e) => setWear(e.target.value as Wear | "all")}
                  className="rounded-lg border border-white/10 bg-[#121526] px-2 py-1 text-[11px] text-slate-200 focus:outline-none"
                >
                  <option value="all">همه ظاهرها</option>
                  {wears.map((w) => (
                    <option key={w.key} value={w.key}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* گرید ۲ ستونه آیتم‌ها */}
              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 bg-[#0e1120] p-8 text-center text-xs text-slate-400">
                  آیتمی با این فیلتر پیدا نشد.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                  {filtered.map((item) => {
                    const off = discountPercent(item.price, item.oldPrice);
                    const rarity = rarityMeta[item.rarity];
                    return (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#121526] p-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-1 text-[10px]">
                            <span
                              className={`rounded-md px-1.5 py-0.5 font-bold ${
                                item.instantDelivery
                                  ? "bg-emerald-500/15 text-emerald-300"
                                  : "bg-amber-500/15 text-amber-300"
                              }`}
                            >
                              {item.instantDelivery ? "ارسال آنی" : `قفل ${item.tradeLockDays} روز`}
                            </span>
                            {item.wear && (
                              <span className="rounded bg-white/10 px-1.5 py-0.5 font-bold text-slate-200">
                                {item.wear}
                              </span>
                            )}
                          </div>

                          <div className="mt-2 flex h-20 items-center justify-center rounded-xl bg-gradient-to-br from-white/5 to-violet-500/10">
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt={`${item.weapon} ${item.name}`}
                                className="h-full w-full rounded-xl object-contain p-1"
                              />
                            ) : (
                              <Crosshair className="h-8 w-8 text-violet-300/60" />
                            )}
                          </div>

                          <div className="mt-2 flex items-center gap-1 text-[10px]">
                            <span className={`rounded px-1.5 py-0.5 font-bold ${rarity.className}`}>
                              {rarity.label}
                            </span>
                            {item.statTrak && (
                              <span className="rounded bg-orange-500/20 px-1.5 py-0.5 font-bold text-orange-300">
                                ST
                              </span>
                            )}
                          </div>

                          <h3 dir="ltr" className="mt-1.5 truncate text-xs font-black text-white">
                            {item.weapon} | {item.name}
                          </h3>
                          <p className="truncate text-[10px] text-slate-400">{item.faName}</p>
                        </div>

                        <div className="mt-2.5 border-t border-white/10 pt-2">
                          {off > 0 && item.oldPrice && (
                            <div className="flex items-center justify-between text-[10px]">
                              <span className="text-slate-500 line-through">
                                {formatPrice(item.oldPrice)}
                              </span>
                              <span className="rounded bg-rose-500/20 px-1 font-bold text-rose-300">
                                %{off}
                              </span>
                            </div>
                          )}
                          <div className="mt-0.5 text-xs font-black text-white">
                            {formatPrice(item.price)}{" "}
                            <span className="text-[10px] font-normal text-slate-400">تومان</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => addToCart(item.id)}
                            className="mt-2 w-full rounded-lg bg-violet-600 py-1.5 text-[11px] font-bold text-white hover:bg-violet-500"
                          >
                            افزودن به سبد
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* تب فروش */}
      {tab === "sell" && (
        <section className="space-y-3 rounded-2xl border border-white/10 bg-[#121526] p-4">
          <h2 className="text-base font-black text-white">فروش آیتم‌ها</h2>
          <p className="text-xs leading-6 text-slate-300">
            پس از پذیرش ترید، مبلغ فروش در کیف پول شما قفل می‌شود و پس از پایان دوره بررسی قابل برداشت خواهد بود.
          </p>
          <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-5 text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>
              <strong>هشدار بازگردانی ترید:</strong> در صورت بازگرداندن آیتم بعد از پذیرش، طبق قوانین، موجودی قفل شده و حساب محدود می‌شود.
            </span>
          </div>
          <button
            type="button"
            onClick={openAuth}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-xs font-bold text-white hover:bg-violet-500"
          >
            <LogIn className="h-4 w-4" />
            ابتدا وارد حساب شوید
          </button>
        </section>
      )}

      {/* تب کیف پول */}
      {tab === "wallet" && (
        <section className="rounded-2xl border border-dashed border-white/15 bg-[#0e1120] p-8 text-center">
          <Wallet className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-3 text-sm font-black text-white">لطفاً وارد حساب کاربری خود شوید</h2>
          <p className="mt-1 text-xs text-slate-400">
            برای مشاهده موجودی و تراکنش‌های کیف پول نیاز به ورود دارید.
          </p>
          <button
            type="button"
            onClick={openAuth}
            className="mt-4 rounded-xl bg-violet-600 px-5 py-2 text-xs font-bold text-white hover:bg-violet-500"
          >
            ورود / ثبت‌نام
          </button>
        </section>
      )}

      {/* تب تاریخچه */}
      {tab === "history" && (
        <section className="space-y-3">
          {orderMsg && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-200">
              {orderMsg}
            </div>
          )}
          {orders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#0e1120] p-8 text-center">
              <History className="mx-auto h-10 w-10 text-slate-400" />
              <h2 className="mt-3 text-sm font-black text-white">هنوز سفارشی ثبت نشده است</h2>
              <p className="mt-1 text-xs text-slate-400">
                پس از ثبت خرید، جزئیات سفارش‌ها اینجا نمایش داده می‌شود.
              </p>
            </div>
          ) : (
            orders.map((o) => (
              <div key={o.id} className="rounded-2xl border border-white/10 bg-[#121526] p-3.5 text-xs">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>سفارش {o.id}</span>
                  <span className="text-slate-400">{o.createdAt}</span>
                </div>
                <div className="mt-2 space-y-1 text-slate-300">
                  {o.items.map((l) => (
                    <div key={l.itemId} className="flex justify-between">
                      <span dir="ltr">{l.title} ×{l.qty}</span>
                      <span>{formatPrice(l.price * l.qty)} ت</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2 border-t border-white/10 pt-2 font-black text-cyan-300">
                  جمع کل: {formatPrice(o.total)} تومان
                </div>
              </div>
            ))
          )}
        </section>
      )}

      {/* تب لینک ترید */}
      {tab === "trade-url" && (
        <section className="space-y-3 rounded-2xl border border-white/10 bg-[#121526] p-4">
          <h2 className="text-sm font-black text-white">تنظیم لینک ترید استیم</h2>
          <p className="text-xs leading-5 text-slate-400">
            نشانی Trade URL خود را برای دریافت خودکار آیتم‌ها ذخیره کنید.
          </p>
          <input
            dir="ltr"
            type="url"
            value={tradeUrl}
            onChange={(e) => setTradeUrl(e.target.value)}
            placeholder="https://steamcommunity.com/tradeoffer/new/?partner=..."
            className="w-full rounded-xl border border-white/10 bg-[#0b0e1a] px-3 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={openAuth}
            className="w-full rounded-xl bg-violet-600 py-2.5 text-xs font-bold text-white hover:bg-violet-500"
          >
            ورود برای ذخیره دائمی
          </button>
        </section>
      )}

      {/* تب سبد خرید */}
      {tab === "cart" && (
        <section className="space-y-3">
          {cartLines.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-[#0e1120] p-10 text-center">
              <ShoppingCart className="mx-auto h-10 w-10 text-slate-400" />
              <h2 className="mt-3 text-sm font-black text-white">سبد خرید شما خالی است</h2>
              <p className="mt-1 text-xs text-slate-400">آیتم‌ها را از بخش خرید به سبد اضافه کنید.</p>
              <button
                type="button"
                onClick={() => setTab("buy")}
                className="mt-4 rounded-xl bg-violet-600 px-5 py-2 text-xs font-bold text-white"
              >
                رفتن به خرید
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                {cartLines.map(({ item, qty }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#121526] p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <div dir="ltr" className="truncate font-bold text-white">
                        {item.weapon} | {item.name}
                      </div>
                      <div className="mt-0.5 text-slate-400">
                        {formatPrice(item.price)} تومان
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => changeQty(item.id, qty - 1)}
                        className="rounded-lg bg-white/10 p-1.5 text-white"
                        aria-label="کم کردن"
                      >
                        {qty === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                      </button>
                      <span className="w-5 text-center font-bold text-white">{qty}</span>
                      <button
                        type="button"
                        onClick={() => changeQty(item.id, qty + 1)}
                        className="rounded-lg bg-white/10 p-1.5 text-white"
                        aria-label="زیاد کردن"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#121526] p-4 text-xs">
                <input
                  type="text"
                  value={customer}
                  onChange={(e) => setCustomer(e.target.value)}
                  placeholder="نام یا آیدی شما"
                  className="w-full rounded-xl border border-white/10 bg-[#0b0e1a] px-3 py-2 text-white placeholder:text-slate-500"
                />
                <input
                  dir="ltr"
                  type="url"
                  value={tradeUrl}
                  onChange={(e) => setTradeUrl(e.target.value)}
                  placeholder="Steam Trade URL"
                  className="w-full rounded-xl border border-white/10 bg-[#0b0e1a] px-3 py-2 text-white placeholder:text-slate-500"
                />
                {orderMsg && <p className="text-rose-400">{orderMsg}</p>}
                <div className="flex items-center justify-between pt-1 text-sm font-black text-white">
                  <span>جمع کل:</span>
                  <span>{formatPrice(cartTotal)} تومان</span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full rounded-xl bg-gradient-to-l from-violet-600 to-fuchsia-600 py-2.5 text-sm font-bold text-white"
                >
                  ثبت سفارش (نمایشی)
                </button>
              </div>
            </>
          )}
        </section>
      )}

      {/* زیرمنوی پایین صفحه مخصوص مارکت (فقط موبایل) */}
      <nav
        aria-label="منوی مارکت"
        dir="rtl"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0c0e1a]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      >
        <div className="grid grid-cols-6 text-[10px]">
          {[
            { key: "buy" as const, label: "خرید", icon: ShoppingBag },
            { key: "sell" as const, label: "فروش", icon: Tag },
            { key: "wallet" as const, label: "کیف پول", icon: Wallet },
            { key: "history" as const, label: "تاریخچه", icon: History },
            { key: "trade-url" as const, label: "لینک ترید", icon: Link2 },
            { key: "cart" as const, label: "سبد خرید", icon: ShoppingCart },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`relative flex flex-col items-center gap-1 py-2.5 font-bold transition ${
                  active ? "text-violet-400" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <span className="relative">
                  <Icon className="h-4 w-4" />
                  {item.key === "cart" && cartCount > 0 && (
                    <span className="absolute -left-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-fuchsia-600 px-1 text-[9px] font-black text-white">
                      {cartCount}
                    </span>
                  )}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
