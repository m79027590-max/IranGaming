import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  PackagePlus,
  Pencil,
  Power,
  RotateCw,
  Search,
  Server,
  ShoppingCart,
  Trash2,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { useMarket } from "@/components/market-store";
import { usePanel } from "@/components/panel-store";
import { PageHeader, Panel } from "@/components/panel";
import { fa, toman } from "@/lib/format";
import {
  orderStatusMeta,
  rarityMeta,
  skinCategories,
  wears,
  type MarketItem,
  type OrderStatus,
  type Rarity,
  type SkinCategory,
  type Wear,
} from "@/lib/market-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "پنل مدیریت | Iran Gaming" },
      {
        name: "description",
        content:
          "مدیریت آیتم‌های بازار اسکین CS2، سفارش‌ها و وضعیت سرورهای بازی در Iran Gaming.",
      },
      { property: "og:title", content: "پنل مدیریت | Iran Gaming" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

type Tab = "items" | "orders" | "servers";

export function AdminPage() {
  const {
    items,
    orders,
    addItem,
    updateItem,
    deleteItem,
    setOrderStatus,
  } = useMarket();
  const { servers, setServerStatus } = usePanel();

  const [activeTab, setActiveTab] = useState<Tab>("items");
  const [itemSearch, setItemSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  // فرم افزودن یا ویرایش آیتم
  const [weapon, setWeapon] = useState("AK-47");
  const [name, setName] = useState("");
  const [faName, setFaName] = useState("");
  const [category, setCategory] = useState<SkinCategory>("rifle");
  const [wear, setWear] = useState<Wear>("FT");
  const [floatVal, setFloatVal] = useState("0.1850");
  const [rarity, setRarity] = useState<Rarity>("classified");
  const [price, setPrice] = useState("2500000");
  const [oldPrice, setOldPrice] = useState("2900000");
  const [stock, setStock] = useState("3");
  const [tradeLock, setTradeLock] = useState("0");
  const [statTrak, setStatTrak] = useState(false);
  const [instantDelivery, setInstantDelivery] = useState(true);
  const [imageUrl, setImageUrl] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setWeapon("AK-47");
    setName("");
    setFaName("");
    setCategory("rifle");
    setWear("FT");
    setFloatVal("0.1850");
    setRarity("classified");
    setPrice("2500000");
    setOldPrice("2900000");
    setStock("3");
    setTradeLock("0");
    setStatTrak(false);
    setInstantDelivery(true);
    setImageUrl("");
  };

  const startEdit = (item: MarketItem) => {
    setEditingId(item.id);
    setWeapon(item.weapon);
    setName(item.name);
    setFaName(item.faName);
    setCategory(item.category);
    if (item.wear) setWear(item.wear);
    setFloatVal(item.float !== undefined ? item.float.toString() : "");
    setRarity(item.rarity);
    setPrice(item.price.toString());
    setOldPrice(item.oldPrice ? item.oldPrice.toString() : "");
    setStock(item.stock.toString());
    setTradeLock(item.tradeLockDays.toString());
    setStatTrak(Boolean(item.statTrak));
    setInstantDelivery(item.instantDelivery);
    setImageUrl(item.imageUrl ?? "");
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !weapon.trim()) {
      toast.error("نام انگلیسی و سلاح را وارد کنید");
      return;
    }

    const priceNum = parseInt(price, 10);
    if (isNaN(priceNum) || priceNum <= 0) {
      toast.error("قیمت معتبر وارد کنید");
      return;
    }

    const parsedFloat = floatVal ? parseFloat(floatVal) : undefined;
    const oldPriceNum = oldPrice ? parseInt(oldPrice, 10) : undefined;
    const stockNum = parseInt(stock, 10) || 0;
    const lockNum = parseInt(tradeLock, 10) || 0;

    const payload = {
      weapon: weapon.trim(),
      name: name.trim(),
      faName: faName.trim() || name.trim(),
      category,
      wear: category === "case" || category === "sticker" ? undefined : wear,
      float: parsedFloat,
      rarity,
      price: priceNum,
      oldPrice: oldPriceNum && oldPriceNum > priceNum ? oldPriceNum : undefined,
      stock: stockNum,
      tradeLockDays: lockNum,
      statTrak,
      instantDelivery: lockNum === 0 ? instantDelivery : false,
      imageUrl: imageUrl.trim() || undefined,
    };

    if (editingId) {
      updateItem(editingId, payload);
      toast.success("آیتم ویرایش شد");
    } else {
      addItem(payload);
      toast.success("آیتم جدید اضافه شد");
    }
    resetForm();
  };

  const filteredItems = useMemo(() => {
    const q = itemSearch.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) =>
      `${i.weapon} ${i.name} ${i.faName}`.toLowerCase().includes(q),
    );
  }, [items, itemSearch]);

  const stats = useMemo(() => {
    const instantCount = items.filter((i) => i.instantDelivery).length;
    const pendingOrders = orders.filter((o) => o.status === "pending").length;
    const onlineServers = servers.filter((s) => s.status === "online").length;
    return {
      totalItems: items.length,
      instantCount,
      pendingOrders,
      totalOrders: orders.length,
      onlineServers,
    };
  }, [items, orders, servers]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="پنل مدیریت Iran Gaming"
        sub="کنترل کاتالوگ اسکین‌ها، سفارش‌های خریداران و وضعیت سرورها"
        action={
          <Link
            to="/market"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-primary-foreground"
          >
            مشاهده بازار
          </Link>
        }
      />

      {/* کارت‌های آمار سریع */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border bg-card/80 p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs">کل آیتم‌ها</span>
            <Layers className="size-4 text-primary" />
          </div>
          <p className="mt-2 font-display text-2xl">{fa(stats.totalItems)}</p>
          <p className="text-[11px] text-muted-foreground">
            {fa(stats.instantCount)} مورد ارسال آنی
          </p>
        </div>

        <div className="rounded-xl border bg-card/80 p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs">سفارش‌های در انتظار</span>
            <Clock className="size-4 text-gold" />
          </div>
          <p className="mt-2 font-display text-2xl text-gold">
            {fa(stats.pendingOrders)}
          </p>
          <p className="text-[11px] text-muted-foreground">
            از {fa(stats.totalOrders)} کل سفارش‌ها
          </p>
        </div>

        <div className="rounded-xl border bg-card/80 p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs">سرورهای فعال</span>
            <Server className="size-4 text-chart-3" />
          </div>
          <p className="mt-2 font-display text-2xl text-chart-3">
            {fa(stats.onlineServers)}
          </p>
          <p className="text-[11px] text-muted-foreground">
            از {fa(servers.length)} سرور کل
          </p>
        </div>

        <div className="rounded-xl border bg-card/80 p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs">ارسال آنی</span>
            <Zap className="size-4 text-primary" />
          </div>
          <p className="mt-2 font-display text-2xl text-primary">
            {fa(stats.instantCount)}
          </p>
          <p className="text-[11px] text-muted-foreground">آماده تحویل فوری</p>
        </div>
      </div>

      {/* تب‌های بالای صفحه مدیریت */}
      <div className="flex gap-2 border-b pb-2">
        <button
          type="button"
          onClick={() => setActiveTab("items")}
          className={cn(
            "rounded-lg px-4 py-2 text-xs font-bold transition-colors",
            activeTab === "items"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground hover:text-foreground",
          )}
        >
          مدیریت آیتم‌های بازار ({fa(items.length)})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("orders")}
          className={cn(
            "rounded-lg px-4 py-2 text-xs font-bold transition-colors",
            activeTab === "orders"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground hover:text-foreground",
          )}
        >
          سفارش‌ها ({fa(orders.length)})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("servers")}
          className={cn(
            "rounded-lg px-4 py-2 text-xs font-bold transition-colors",
            activeTab === "servers"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground hover:text-foreground",
          )}
        >
          سرورها ({fa(servers.length)})
        </button>
      </div>

      {/* تب ۱: آیتم‌ها */}
      {activeTab === "items" && (
        <div className="space-y-6">
          {/* فرم افزودن / ویرایش */}
          <Panel
            title={editingId ? "ویرایش آیتم بازار" : "افزودن آیتم جدید به بازار"}
            action={
              editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-muted-foreground hover:text-foreground"
                >
                  انصراف از ویرایش
                </button>
              )
            }
          >
            <form onSubmit={handleSaveItem} className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  نوع سلاح / دسته‌بندی
                </label>
                <input
                  type="text"
                  value={weapon}
                  onChange={(e) => setWeapon(e.target.value)}
                  placeholder="مثلاً AK-47 یا Karambit"
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                  dir="ltr"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  نام انگلیسی اسکین
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً Redline یا Asiimov"
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                  dir="ltr"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  نام یا عنوان فارسی
                </label>
                <input
                  type="text"
                  value={faName}
                  onChange={(e) => setFaName(e.target.value)}
                  placeholder="مثلاً اک‌اچ ۴۷ ردلاین"
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  دسته‌بندی
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as SkinCategory)}
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                >
                  {skinCategories.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  وضعیت ظاهری (Wear)
                </label>
                <select
                  value={wear}
                  onChange={(e) => setWear(e.target.value as Wear)}
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs font-mono outline-none focus:border-primary"
                >
                  {wears.map((w) => (
                    <option key={w.key} value={w.key}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  عدد Float (بین ۰ تا ۱)
                </label>
                <input
                  type="number"
                  step="0.0001"
                  min="0"
                  max="1"
                  value={floatVal}
                  onChange={(e) => setFloatVal(e.target.value)}
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs font-mono outline-none focus:border-primary"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  کمیابی (Rarity)
                </label>
                <select
                  value={rarity}
                  onChange={(e) => setRarity(e.target.value as Rarity)}
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                >
                  {Object.entries(rarityMeta).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  قیمت فروش (تومان)
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                  dir="ltr"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  قیمت قبل از تخفیف (اختیاری)
                </label>
                <input
                  type="number"
                  value={oldPrice}
                  onChange={(e) => setOldPrice(e.target.value)}
                  placeholder="مثلاً ۳۰۰۰۰۰۰"
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  موجودی در انبار
                </label>
                <input
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  min="0"
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  قفل ترید (روز)
                </label>
                <input
                  type="number"
                  value={tradeLock}
                  onChange={(e) => setTradeLock(e.target.value)}
                  min="0"
                  max="15"
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground">
                  آدرس عکس (در پوشه public یا لینک اینترنتی)
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/images/market/ak47-redline.webp"
                  className="mt-1 w-full rounded-lg border bg-background/80 p-2 text-xs outline-none focus:border-primary"
                  dir="ltr"
                />
              </div>

              <div className="col-span-full flex flex-wrap items-center gap-4 border-t pt-3">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={instantDelivery}
                    onChange={(e) => setInstantDelivery(e.target.checked)}
                    className="size-4 rounded accent-primary"
                  />
                  <span>ارسال آنی (تحویل فوری بدون قفل ترید)</span>
                </label>

                <label className="inline-flex cursor-pointer items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={statTrak}
                    onChange={(e) => setStatTrak(e.target.checked)}
                    className="size-4 rounded accent-primary"
                  />
                  <span className="font-bold text-gold">دارای شمارنده StatTrak™</span>
                </label>

                <button
                  type="submit"
                  className="mr-auto inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-xs font-bold text-primary-foreground hover:opacity-95"
                >
                  <PackagePlus className="size-4" />
                  {editingId ? "ثبت ویرایش آیتم" : "افزودن به بازار"}
                </button>
              </div>
            </form>
          </Panel>

          {/* لیست آیتم‌های بازار */}
          <Panel
            title="فهرست و ویرایش آیتم‌های موجود"
            action={
              <label className="relative block">
                <Search className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={itemSearch}
                  onChange={(e) => setItemSearch(e.target.value)}
                  placeholder="جستجو در لیست..."
                  className="rounded-lg border bg-background/80 py-1.5 pr-8 pl-2 text-xs outline-none focus:border-primary"
                />
              </label>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="border-b text-muted-foreground">
                    <th className="py-2 pr-2">اسکین</th>
                    <th className="py-2">دسته / کیفیت</th>
                    <th className="py-2">قیمت</th>
                    <th className="py-2">موجودی</th>
                    <th className="py-2">وضعیت تحویل</th>
                    <th className="py-2 pl-2 text-left">عملیات</th>
                  </tr>
                </thead>
                                <tbody className="divide-y divide-border/60">
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="hover:bg-accent/30">
                      <td className="py-3 pr-2">
                        <div className="font-bold" dir="ltr">
                          {item.weapon} | {item.name}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          {item.faName}
                        </div>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono">{item.wear ?? "—"}</span>
                          <span
                            className={cn(
                              "rounded px-1.5 py-0.5 text-[10px] font-bold",
                              rarityMeta[item.rarity].className,
                            )}
                          >
                            {rarityMeta[item.rarity].label}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 font-bold text-primary">
                        {toman(item.price)}
                      </td>
                      <td className="py-3 font-mono">{fa(item.stock)}</td>
                      <td className="py-3">
                        {item.instantDelivery ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-primary">
                            <Zap className="size-3" />
                            ارسال آنی
                          </span>
                        ) : (
                          <span className="text-[11px] text-gold">
                            قفل {fa(item.tradeLockDays)} روز
                          </span>
                        )}
                      </td>
                      <td className="py-3 pl-2 text-left">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            title="ویرایش"
                            className="rounded-md border p-1.5 hover:bg-accent"
                          >
                            <Pencil className="size-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`آیا «${item.name}» حذف شود؟`)) {
                                deleteItem(item.id);
                                toast.success("آیتم حذف شد");
                              }
                            }}
                            title="حذف"
                            className="rounded-md border border-destructive/30 p-1.5 text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>
      )}

      {/* تب ۲: سفارش‌ها */}
      {activeTab === "orders" && (
        <Panel title="سفارش‌های ثبت‌شده مشتریان">
          {orders.length === 0 ? (
            <div className="rounded-xl border border-dashed p-8 text-center text-xs text-muted-foreground">
              هنوز هیچ سفارشی ثبت نشده است. پس از خرید در بازار، اطلاعات سفارش و
              Trade URL خریدار در این بخش نشان داده می‌شود.
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="rounded-xl border bg-background/50 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-primary">
                        {ord.id}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({ord.createdAt})
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-md px-2 py-0.5 text-xs font-bold",
                          orderStatusMeta[ord.status].className,
                        )}
                      >
                        {orderStatusMeta[ord.status].label}
                      </span>
                      <select
                        value={ord.status}
                        onChange={(e) => {
                          setOrderStatus(ord.id, e.target.value as OrderStatus);
                          toast.success("وضعیت سفارش تغییر کرد");
                        }}
                        className="rounded border bg-background px-2 py-1 text-xs outline-none"
                      >
                        <option value="pending">در انتظار</option>
                        <option value="sending">در حال ارسال</option>
                        <option value="completed">تکمیل‌شده</option>
                        <option value="cancelled">لغو شده</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                    <div>
                      <span className="text-muted-foreground">خریدار: </span>
                      <span className="font-bold">{ord.customer}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">جمع کل: </span>
                      <span className="font-bold text-primary">
                        {toman(ord.total)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 rounded-lg bg-card p-2 text-xs">
                    <span className="text-muted-foreground">Steam Trade URL: </span>
                    <span className="font-mono select-all text-xs" dir="ltr">
                      {ord.tradeUrl || "ثبت نشده"}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span>اقلام:</span>
                    {ord.items.map((line, idx) => (
                      <span
                        key={idx}
                        className="rounded bg-secondary px-2 py-0.5 text-foreground"
                      >
                        {line.title} × {fa(line.qty)}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Panel>
      )}

      {/* تب ۳: مدیریت سرورها */}
      {activeTab === "servers" && (
        <Panel title="مدیریت وضعیت سرورهای آنلاین بازی">
          <div className="grid gap-3 sm:grid-cols-2">
            {servers.map((s) => (
              <div
                key={s.id}
                className="rounded-xl border bg-background/50 p-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">{s.name}</h3>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[11px] font-bold",
                      s.status === "online"
                        ? "bg-primary/20 text-primary"
                        : "bg-destructive/20 text-destructive",
                    )}
                  >
                    {s.status === "online" ? "روشن" : "خاموش"}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-muted-foreground" dir="ltr">
                  {s.ip}
                </p>

                <div className="mt-4 flex gap-2">
                  {s.status === "offline" ? (
                    <button
                      type="button"
                      onClick={() => {
                        setServerStatus(s.id, "online");
                        toast.success(`${s.name} روشن شد`);
                      }}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary py-1.5 text-xs font-bold text-primary-foreground"
                    >
                      <Power className="size-3.5" />
                      روشن کردن
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          toast(`${s.name} در حال ری‌استارت است…`);
                        }}
                        className="inline-flex w-1/2 items-center justify-center gap-1.5 rounded-lg bg-secondary py-1.5 text-xs font-bold hover:bg-accent"
                      >
                        <RotateCw className="size-3.5" />
                        ری‌استارت
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setServerStatus(s.id, "offline");
                          toast(`${s.name} خاموش شد`);
                        }}
                        className="inline-flex w-1/2 items-center justify-center gap-1.5 rounded-lg bg-destructive/15 py-1.5 text-xs font-bold text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      >
                        <Power className="size-3.5" />
                        خاموش
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}

