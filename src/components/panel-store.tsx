import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { setQty, type Cart } from "@/lib/cart";
import { initialServers, type GameServer, type ServerStatus } from "@/lib/panel-data";

type Store = {
  cart: Cart;
  addToCart: (id: string) => void;
  changeQty: (id: string, qty: number) => void;
  clearCart: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  servers: GameServer[];
  setServerStatus: (id: string, status: ServerStatus) => void;
  joined: string[];
  toggleJoin: (id: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function PanelProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [servers, setServers] = useState<GameServer[]>(initialServers);
  const [joined, setJoined] = useState<string[]>([]);

  const addToCart = useCallback(
    (id: string) => setCart((c) => setQty(c, id, (c[id] ?? 0) + 1)),
    [],
  );
  const changeQty = useCallback((id: string, qty: number) => setCart((c) => setQty(c, id, qty)), []);
  const clearCart = useCallback(() => setCart({}), []);
  const setServerStatus = useCallback((id: string, status: ServerStatus) => {
    setServers((list) =>
      list.map((s) =>
        s.id !== id
          ? s
          : status === "online"
            ? { ...s, status, cpu: 24, ram: 35, ping: 15 }
            : { ...s, status, players: 0, cpu: 0, ram: 0, ping: 0 },
      ),
    );
  }, []);
  const toggleJoin = useCallback(
    (id: string) => setJoined((j) => (j.includes(id) ? j.filter((x) => x !== id) : [...j, id])),
    [],
  );

  const value = useMemo(
    () => ({
      cart,
      addToCart,
      changeQty,
      clearCart,
      cartOpen,
      setCartOpen,
      servers,
      setServerStatus,
      joined,
      toggleJoin,
    }),
    [cart, addToCart, changeQty, clearCart, cartOpen, servers, setServerStatus, joined, toggleJoin],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePanel(): Store {
  const v = useContext(Ctx);
  if (!v) throw new Error("usePanel must be used inside PanelProvider");
  return v;
}
