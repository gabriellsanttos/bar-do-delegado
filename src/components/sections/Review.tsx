"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const topics = ["Atendimento", "Ambiente", "Comida e bebida"];
const field = "w-full rounded-xl border border-white/15 bg-bg px-4 py-3 outline-none focus:border-amber";

export function Review() {
  const [rates, setRates] = useState<Record<string, number>>({});
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const ready = topics.every((t) => rates[t]);

  function send() {
    const msg = ["*Avaliação: Bar do Delegado*", name && `Cliente: ${name}`, ...topics.map((t) => `${t}: ${rates[t]}/5`), comment && `Comentário: ${comment}`].filter(Boolean).join("\n");
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="avaliar" className="bg-surface/60 px-5 py-24">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-display text-4xl md:text-5xl">Como foi sua noite?</h2>
        <p className="mt-3 text-cream/60">Leva menos de um minuto e ajuda a gente a melhorar.</p>
        <div className="mt-8 space-y-5">
          {topics.map((t) => (
            <div key={t} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <span>{t}</span>
              <div className="flex gap-1" role="radiogroup" aria-label={t}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} role="radio" aria-checked={rates[t] === n} aria-label={`${n} de 5`} onClick={() => setRates({ ...rates, [t]: n })} className="p-1">
                    <motion.span key={`${rates[t] ?? 0}-${n}`} className="block" initial={n <= (rates[t] ?? 0) ? { scale: 0.5 } : false} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 12, delay: n * 0.06 }}><Star size={28} className={n <= (rates[t] ?? 0) ? "fill-amber text-amber" : "text-cream/30"} /></motion.span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <input className={field} placeholder="Seu nome (opcional)" value={name} onChange={(e) => setName(e.target.value)} aria-label="Seu nome" />
          <textarea className={field} rows={3} placeholder="Quer deixar um comentário?" value={comment} onChange={(e) => setComment(e.target.value)} aria-label="Comentário" />
          <button disabled={!ready} onClick={send} className="flex w-full items-center justify-center gap-2 rounded-full bg-amber py-4 font-semibold text-bg transition enabled:hover:bg-copper enabled:hover:text-cream disabled:opacity-40">
            <Send size={18} /> Enviar avaliação
          </button>
        </div>
      </div>
    </section>
  );
}