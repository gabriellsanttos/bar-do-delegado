"use client";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={`https://wa.me/${siteConfig.whatsapp}`}
      target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp"
      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, type: "spring" }}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-amber text-bg shadow-[0_0_30px_rgba(232,169,59,0.45)] md:hidden"
    >
      <motion.span aria-hidden className="absolute inset-0 rounded-full bg-amber"
        animate={{ scale: [1, 1.6], opacity: [0.5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} />
      <MessageCircle className="relative" />
    </motion.a>
  );
}