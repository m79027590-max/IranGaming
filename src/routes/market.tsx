import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Search, SlidersHorizontal, Zap } from "lucide-react";
import { useMemo, useState } from "react";

import { useMarket } from "@/components/market-store";
import { PageHeader } from "@/components/panel";
import { SkinCard } from "@/components/skin-card";
import { fa } from "@/lib/format";
import {
  skinCategories,
  wears,
  type SkinCategory,
  type Wear,
} from "@/lib/market-data";
import { cn } from "@/lib/utils";

type SortKey = "newest" | "price-asc" | "price-desc" | "float-asc";

export const Route = createFileRoute("/market")({
  head: () => ({
    meta: [
      { title: "بازار اسکین CS2 و آیتم استیم | Iran Gaming" },
      {
        name: "description",
        content:
          "خرید و بررسی اسکین‌های CS2، چاقو، دستکش، کیس و استیکر با فیلتر وضعیت ظاهری، Float و ارسال آنی در Iran Gaming.",
      },
      { property: "og:title", content: "بازار اسکین CS2 | Iran Gaming" },
      {
        property: "og:description",
        content: "فیلتر سریع بر اساس دسته‌بندی، Float، StatTrak و ارسال آنی.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MarketPage,
});

function MarketPage() {
  const { items, addToCart } = useMarket();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SkinCategory | "all">("all");
  const [wear, setWear] = useState<Wear | "all">("all");
  const [instantOnly, setInstantOnly] = useState(false);
  const [statTrakOnly, setStatTrakOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("newest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (wear !== "all" && item.wear !== wear) return false;
      if (instantOnly && !item.instantDelivery) return false;
      if (statTrakOnly && !item.statTrak) return false;
      if (q) {
        const hay = `${item.weapon} ${item.name} ${item.faName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "float-asc") {
      return [...list].sort((a, b) => (a.float ?? 2) - (b.float ?? 2));
    }
    return list;
  }, [items, query, category, wear, instantOnly, statTrakOnly, sort]);

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setWear("all");
    setInstantOnly(false);
    setStatTrakOnly(false);
    setSort("newest");
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="بازار اسکین CS2"
        sub={`${fa(filtered.length)} آیتم موجود از ${fa(items.length)} مورد`}
        action={
          <Link
            to="/guide"
            className="inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-xs font-bold hover:border-primary/50"
          >
            <BookOpen className="size-4 text-primary" />
            آموزش Trade URL
          </Link>
        }
      />

      {/* بنر بالای بازار (در صورت گذاشتن فایل public/images/hero-market.webp) */}
      <div className="relative overflow-hidden rounded-2xl border bg-linear-to-l from-card via-secondary/80 to-background p-5 sm:p-7">
        <div className="grid-lines absolute inset-0 opacity-40" />
        <div className="relative z-10 max-w-xl space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-bold text-primary">
            <Zap className="size-3.5" />
            تحویل سریع آیتم‌های استیم
          </span>
          <h2 className="font-display text-2xl sm:text-3xl">
            بازار اختصاصی Iran Gaming
          </h2>
          <p className="text-xs leading-6 text-muted-foreground sm:text-sm">
            اسکین‌ها را بر اساس دسته‌بندی، وضعیت ظاهری و Float مقایسه کن. در نسخه
            فعلی همه‌چیز با داده نمونه و بدون پرداخت واقعی اجرا می‌شود.
          </p>
        </div>
      </div>

      {/* جستجو و فیلترها */}
      <div className="space-y-3 rounded-xl border bg-card/80 p-4 shadow-panel">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی نام انگلیسی یا فارسی (مثلاً AK-47، آسیموف، کارامبیت)..."
              className="w-full rounded-lg border bg-background/70 py-2.5 pr-9 pl-3 text-sm outline-none focus:border-primary"
            />
          </label>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="size-4 shrink-0 text-muted-foreground" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="مرتب‌سازی"
              className="w-full rounded-lg border bg-background/70 px-3 py-2.5 text-xs font-bold outline-none focus:border-primary md:w-44"
            >
              <option value="newest">پیش‌فرض</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
              <option value="float-asc">کمترین Float</option>
            </select>
          </div>
        </div>

        {/* دسته‌بندی‌ها */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-bold transition-colors",
              category === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-muted-foreground hover:text-foreground",
            )}
          >
            همه
          </button>
          {skinCategories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setCategory(cat.key)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-bold transition-colors",
                category === cat.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* وضعیت ظاهری و سوییچ‌ها */}
        <div className="flex flex-wrap items-center gap-2 border-t pt-3">
          <button
            type="button"
            onClick={() => setWear("all")}
            className={cn(
              "rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold",
              wear === "all"
                ? "border-primary bg-primary/15 text-primary"
                : "bg-background/50 text-muted-foreground",
            )}
          >
            ALL
          </button>
          {wears.map((w) => (
            <button
              key={w.key}
              type="button"
              onClick={() => setWear(w.key)}
              title={w.label}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold",
                wear === w.key
                  ? "border-primary bg-primary/15 text-primary"
                  : "bg-background/50 text-muted-foreground",
              )}
            >
              {w.key}
            </button>
          ))}

          <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" />

          <button
            type="button"
            onClick={() => setInstantOnly((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-bold",
              instantOnly
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-background/50 text-muted-foreground",
            )}
          >
            <Zap className="size-3" />
            ارسال آنی
          </button>

          <button
            type="button"
            onClick={() => setStatTrakOnly((v) => !v)}
            className={cn(
              "rounded-md border px-2.5 py-1 text-[11px] font-bold",
              statTrakOnly
                ? "border-gold bg-gold/20 text-gold"
                : "bg-background/50 text-muted-foreground",
            )}
          >
            StatTrak™
          </button>

          <button
            type="button"
            onClick={resetFilters}
            className="mr-auto text-[11px] font-bold text-muted-foreground hover:text-foreground"
          >
            پاک کردن فیلترها
          </button>
        </div>
      </div>

      {/* لیست کارت‌ها */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card/50 p-10 text-center">
          <p className="text-sm font-bold">هیچ آیتمی با این فیلترها پیدا نشد.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
          >
            نمایش همه آیتم‌ها
          </button>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <SkinCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
}
