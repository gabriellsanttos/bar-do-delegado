"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { menuItems, categoryLabels } from "@/data/menu";
import { formatPrice } from "@/lib/whatsapp";
import { useCart } from "@/components/cart/CartProvider";

export function Menu() {
  const cats = Object.keys(categoryLabels);
  const [active, setActive] = useState(cats[0]);
  const { add } = useCart();
  return (
    <section id="cardapio" className="bg-surface/60 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl md:text-5xl">Cardápio</h2>
        <p className="mt-3 text-sm text-cream/50">Itens e preços de exemplo. Atualize em src/data/menu.ts.</p>
        <div role="tablist" className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {cats.map((c) => (
            <button key={c} role="tab" aria-selected={active === c} onClick={() => setActive(c)}
              className={`shrink-0 rounded-full border px-5 py-2 text-sm transition ${active === c ? "border-amber bg-amber text-bg" : "border-white/15 hover:border-amber"}`}>
              {categoryLabels[c]}
            </button>
          ))}
        </div>
        <motion.ul role="tabpanel" aria-label={categoryLabels[active]} key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mt-8 grid gap-4 md:grid-cols-2">
          {menuItems.filter((i) => i.category === active).map((i) => (
            <motion.li key={i.id} whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur">
              <div>
                <h3 className="font-display text-xl">{i.name}</h3>
                <p className="mt-1 text-sm text-cream/60">{i.description}</p>
                <p className="mt-3 font-semibold text-amber">{formatPrice(i.price)}</p>
              </div>
              <motion.button whileTap={{ scale: 0.8, rotate: 90 }} onClick={() => add(i)} aria-label={`Adicionar ${i.name}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber text-bg transition hover:bg-copper hover:text-cream"><Plus /></motion.button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}