"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Send } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { buildWhatsAppUrl, formatPrice } from "@/lib/whatsapp";
import { OrderType } from "@/types";

const field = "w-full rounded-xl border border-white/15 bg-bg px-4 py-3 outline-none focus:border-amber";

export function Order() {
  const { lines, add, remove, clear, total } = useCart();
  const [type, setType] = useState<OrderType>("local");
  const [name, setName] = useState("");
  const [extra, setExtra] = useState("");
  const [notes, setNotes] = useState("");
  const extraLabel = type === "local" ? "Número da mesa" : type === "entrega" ? "Endereço de entrega" : "";
  const ready = lines.length > 0 && name.trim() && (type === "retirada" || extra.trim());

  function send() {
    const tipo = { local: "Consumo no local", retirada: "Retirada", entrega: "Entrega" }[type];
    const msg = [
      "*Novo pedido: Bar do Delegado*", "",
      `Cliente: ${name}`, `Tipo: ${tipo}`,
      type === "local" ? `Mesa: ${extra}` : type === "entrega" ? `Endereço: ${extra}` : "",
      "", ...lines.map((l) => `${l.qty}x ${l.item.name} (${formatPrice(l.item.price * l.qty)})`),
      "", `*Total: ${formatPrice(total)}*`, notes ? `Obs.: ${notes}` : "",
    ].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="pedido" className="px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl md:text-5xl">Seu pedido</h2>
          {lines.length === 0 ? <p className="mt-6 text-cream/60">Nada por aqui ainda. <a href="#cardapio" className="text-amber underline">Escolha itens no cardápio</a>.</p> : (
            <ul className="mt-6 divide-y divide-white/10">
              <AnimatePresence initial={false}>
              {lines.map((l) => (
                <motion.li key={l.item.id} layout initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex items-center justify-between py-4">
                  <div><p>{l.item.name}</p><p className="text-sm text-amber">{formatPrice(l.item.price * l.qty)}</p></div>
                  <div className="flex items-center gap-3">
                    <button aria-label="Remover um" onClick={() => remove(l.item.id)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20"><Minus size={14} /></button>
                    <span className="w-5 text-center">{l.qty}</span>
                    <button aria-label="Adicionar um" onClick={() => add(l.item)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20"><Plus size={14} /></button>
                  </div>
                </motion.li>
              ))}
              </AnimatePresence>
              <li className="flex justify-between py-4 text-lg font-semibold"><span>Total</span><span className="text-amber">{formatPrice(total)}</span></li>
            </ul>
          )}
        </div>
        <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Tipo de pedido">
            {([["local", "No local"], ["retirada", "Retirada"], ["entrega", "Entrega"]] as const).map(([v, l]) => (
              <button key={v} role="radio" aria-checked={type === v} onClick={() => setType(v)}
                className={`rounded-xl border py-3 text-sm ${type === v ? "border-amber bg-amber text-bg" : "border-white/15"}`}>{l}</button>
            ))}
          </div>
          <input className={field} placeholder="Seu nome" value={name} onChange={(e) => setName(e.target.value)} aria-label="Seu nome" />
          {extraLabel && <input className={field} placeholder={extraLabel} value={extra} onChange={(e) => setExtra(e.target.value)} aria-label={extraLabel} />}
          <textarea className={field} rows={3} placeholder="Observações (opcional)" value={notes} onChange={(e) => setNotes(e.target.value)} aria-label="Observações" />
          <button disabled={!ready} onClick={send} className="flex w-full items-center justify-center gap-2 rounded-full bg-amber py-4 font-semibold text-bg transition enabled:hover:bg-copper enabled:hover:text-cream disabled:opacity-40">
            <Send size={18} /> Enviar pelo WhatsApp
          </button>
          {lines.length > 0 && <button onClick={clear} className="w-full text-sm text-cream/50 hover:text-cream">Limpar pedido</button>}
        </div>
      </div>
    </section>
  );
}