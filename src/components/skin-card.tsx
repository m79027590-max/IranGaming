import { Clock, ShoppingCart, Sparkles, Zap } from "lucide-react";
import { toast } from "sonner";

import { discountPercent, rarityMeta, type MarketItem } from "@/lib/market-data";
import { fa, toman } from "@/lib/format";
import { cn } from "@/lib/utils";

export function SkinCard({
  item,
  onAdd,
}: {
  item: MarketItem;
  onAdd: (id: string) => void;
}) {
  const discount = discountPercent(item.price, item.oldPrice);
  const rarity = rarityMeta[item.rarity];
  const floatPct = item.float !== undefined ? Math.min(100, Math.max(0, item.float * 100)) : null;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border bg-card/80 shadow-panel transition-colors hover:border-primary/50">
      {/* تصویر و برچسب‌ها */}
      <div className="relative grid h-36 place-items-center bg-linear-to-br from-secondary to-background/80 p-3 sm:h-40">
        <div className="grid-lines absolute inset-0 opacity-60" />
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={`${item.weapon} | ${item.name}`}
            loading="lazy"
            className="relative max-h-28 w-auto object-contain transition-transform group-hover:scale-105"
          />
        ) : (
          <Sparkles className="relative size-12 text-primary/70 transition-transform group-hover:scale-110" />
        )}

        <div className="absolute top-2 right-2 flex flex-wrap gap-1">
          {item.instantDelivery && (
            <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
              <Zap className="size-3" />
              ارسال آنی
            </span>
          )}
          {item.statTrak && (
            <span className="rounded-md bg-gold/20 px-1.5 py-0.5 text-[10px] font-bold text-gold">
              StatTrak™
            </span>
          )}
        </div>

        {discount > 0 && (
          <span className="absolute top-2 left-2 rounded-md bg-magenta px-1.5 py-0.5 text-[10px] font-bold text-magenta-foreground">
            -{fa(discount)}٪
          </span>
        )}

        {item.wear && (
          <span className="absolute right-2 bottom-2 rounded bg-background/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-foreground">
            {item.wear}
          </span>
        )}
      </div>

      {/* اطلاعات آیتم */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] text-muted-foreground" dir="ltr">
            {item.weapon}
          </span>
          <span className={cn("shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold", rarity.className)}>
            {rarity.label}
          </span>
        </div>

        <div>
          <h3 className="truncate text-sm font-bold" dir="ltr">
            {item.name}
          </h3>
          <p className="truncate text-xs text-muted-foreground">{item.faName}</p>
        </div>

        {floatPct !== null && item.float !== undefined && (
          <div className="space-y-1">
            <div className="flex justify-between font-mono text-[10px] text-muted-foreground" dir="ltr">
              <span>Float</span>
              <span>{item.float.toFixed(4)}</span>
            </div>
            <div className="relative h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-full bg-linear-to-l from-destructive via-gold to-primary opacity-75" />
              <span
                className="absolute top-0 h-full w-1 rounded-full bg-foreground"
                style={{ left: `${floatPct}%` }}
              />
            </div>
          </div>
        )}

        {!item.instantDelivery && item.tradeLockDays > 0 && (
          <p className="inline-flex items-center gap-1 text-[11px] text-gold">
            <Clock className="size-3" />
            قفل ترید: {fa(item.tradeLockDays)} روز
          </p>
        )}

        {/* قیمت و دکمه خرید */}
        <div className="mt-auto pt-2">
          {item.oldPrice && item.oldPrice > item.price && (
            <p className="text-[11px] text-muted-foreground line-through">{toman(item.oldPrice)}</p>
          )}
          <p className="font-display text-lg text-primary">{toman(item.price)}</p>
        </div>

        <button
          type="button"
          disabled={item.stock <= 0}
          onClick={() => {
            onAdd(item.id);
            toast.success(`«${item.weapon} | ${item.name}» به سبد اضافه شد`);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary/15 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-40"
        >
          <ShoppingCart className="size-4" />
          {item.stock > 0 ? "افزودن به سبد" : "ناموجود"}
        </button>
      </div>
    </article>
  );
}
