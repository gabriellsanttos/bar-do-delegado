"use client";
import { createContext, useContext, useState, useMemo, ReactNode } from "react";
import { MenuItem } from "@/types";

type Line = { item: MenuItem; qty: number };
type Ctx = { lines: Line[]; add: (i: MenuItem) => void; remove: (id: string) => void; clear: () => void; count: number; total: number };
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const value = useMemo<Ctx>(() => ({
    lines,
    add: (item) => setLines((l) => l.some((x) => x.item.id === item.id) ? l.map((x) => x.item.id === item.id ? { ...x, qty: x.qty + 1 } : x) : [...l, { item, qty: 1 }]),
    remove: (id) => setLines((l) => l.flatMap((x) => x.item.id !== id ? [x] : x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : [])),
    clear: () => setLines([]),
    count: lines.reduce((s, x) => s + x.qty, 0),
    total: lines.reduce((s, x) => s + x.qty * x.item.price, 0),
  }), [lines]);
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
export const useCart = () => { const c = useContext(CartCtx); if (!c) throw new Error("CartProvider ausente"); return c; };