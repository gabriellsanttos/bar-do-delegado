"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu as MenuIcon, X, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/components/cart/CartProvider";

const links = [["Início", "#inicio"], ["Galeria", "#galeria"], ["Cardápio", "#cardapio"], ["Avaliar", "#avaliar"], ["Onde estamos", "#local"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="font-display text-lg font-semibold sm:text-xl">{siteConfig.name}</a>
        <nav className="hidden gap-8 text-sm md:flex" aria-label="Principal">
          {links.map(([l, h]) => <a key={h} href={h} className="text-cream/70 transition hover:text-amber">{l}</a>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#pedido" className="flex items-center gap-2 rounded-full bg-amber px-3 py-2 text-sm font-semibold text-bg sm:px-4 transition hover:bg-copper hover:text-cream">
            <ShoppingBag size={16} /> <span className="hidden min-[400px]:inline">Fazer </span>pedido{count > 0 && <motion.span key={count} initial={{ scale: 1.8 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }} className="rounded-full bg-bg px-2 text-xs text-amber">{count}</motion.span>}
          </a>
          <button className="md:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 bg-bg px-5 py-3 md:hidden" aria-label="Mobile">
          {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 text-lg">{l}</a>)}
        </nav>
      )}
    </header>
  );
}