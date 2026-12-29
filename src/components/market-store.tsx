import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  initialMarketItems,
  type MarketItem,
  type MarketOrder,
  type OrderStatus,
} from "@/lib/market-data";

const STORAGE_KEY = "iran-gaming-market-v1";

type StoredState = {
  items: MarketItem[];
  orders: MarketOrder[];
  cart: Record<string, number>;
};

type MarketStore = {
  items: MarketItem[];
  orders: MarketOrder[];
  cart: Record<string, number>;
  cartCount: number;
  cartTotal: number;
  addToCart: (id: string) => void;
  changeQty: (id: string, qty: number) => void;
  clearCart: () => void;
  addItem: (item: Omit<MarketItem, "id">) => void;
  updateItem: (id: string, patch: Partial<MarketItem>) => void;
  deleteItem: (id: string) => void;
  placeOrder: (customer: string, tradeUrl: string) => MarketOrder | null;
  setOrderStatus: (id: string, status: OrderStatus) => void;
};

const MarketCtx = createContext<MarketStore | null>(null);

export function MarketProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<MarketItem[]>(initialMarketItems);
  const [orders, setOrders] = useState<MarketOrder[]>([]);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);

  // خواندن اطلاعات ذخیره‌شده فقط در مرورگر برای جلوگیری از تداخل SSR
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredState>;
        if (Array.isArray(parsed.items)) setItems(parsed.items);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (parsed.cart && typeof parsed.cart === "object") setCart(parsed.cart);
      }
    } catch {
      // در صورت خراب بودن داده ذخیره شده، مقادیر پیش‌فرض می‌ماند
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredState = { items, orders, cart };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // فضای مرورگر ممکن است پر یا محدود باشد
    }
  }, [hydrated, items, orders, cart]);

  const addToCart = useCallback((id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }, []);

  const changeQty = useCallback((id: string, qty: number) => {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) {
        delete next[id];
      } else {
        next[id] = qty;
      }
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setCart({}), []);

  const addItem = useCallback((item: Omit<MarketItem, "id">) => {
    const id = `m-${Date.now()}`;
    setItems((prev) => [{ ...item, id }, ...prev]);
  }, []);

  const updateItem = useCallback((id: string, patch: Partial<MarketItem>) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }, []);

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
    setCart((prev) => {
      if (!(id in prev)) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const placeOrder = useCallback(
    (customer: string, tradeUrl: string): MarketOrder | null => {
      const lines = Object.entries(cart)
        .map(([itemId, qty]) => {
          const found = items.find((i) => i.id === itemId);
          if (!found || qty <= 0) return null;
          return {
            itemId,
            title: `${found.weapon} | ${found.name}`,
            qty,
            price: found.price,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      if (lines.length === 0) return null;

      const total = lines.reduce((sum, l) => sum + l.qty * l.price, 0);
      const order: MarketOrder = {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        customer: customer.trim() || "خریدار مهمان",
        tradeUrl: tradeUrl.trim(),
        items: lines,
        total,
        status: "pending",
        createdAt: new Date().toLocaleDateString("fa-IR"),
      };

      setOrders((prev) => [order, ...prev]);
      setCart({});
      return order;
    },
    [cart, items],
  );

  const setOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }, []);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const cartTotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const found = items.find((i) => i.id === id);
        return found ? sum + found.price * qty : sum;
      }, 0),
    [cart, items],
  );

  const value = useMemo(
    () => ({
      items,
      orders,
      cart,
      cartCount,
      cartTotal,
      addToCart,
      changeQty,
      clearCart,
      addItem,
      updateItem,
      deleteItem,
      placeOrder,
      setOrderStatus,
    }),
    [
      items,
      orders,
      cart,
      cartCount,
      cartTotal,
      addToCart,
      changeQty,
      clearCart,
      addItem,
      updateItem,
      deleteItem,
      placeOrder,
      setOrderStatus,
    ],
  );

  return <MarketCtx.Provider value={value}>{children}</MarketCtx.Provider>;
}

export function useMarket(): MarketStore {
  const ctx = useContext(MarketCtx);
  if (!ctx) throw new Error("useMarket must be used inside MarketProvider");
  return ctx;
}
