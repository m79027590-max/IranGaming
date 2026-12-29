export type Cart = Record<string, number>;

export function cartCount(cart: Cart): number {
  return Object.values(cart).reduce((a, q) => a + q, 0);
}

export function cartTotal(cart: Cart, products: { id: string; price: number }[]): number {
  return products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);
}

export function setQty(cart: Cart, id: string, qty: number): Cart {
  const next = { ...cart };
  if (qty <= 0) delete next[id];
  else next[id] = qty;
  return next;
}
