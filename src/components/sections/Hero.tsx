"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site";

const line = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const } } };
const fade = (delay: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.7 } });

export function Hero() {
  const { scrollY } = useScroll();
  const glowY = useTransform(scrollY, [0, 600], [0, 140]);
  const glow2Y = useTransform(scrollY, [0, 600], [0, -80]);

  return (
    <section id="inicio" className="relative flex min-h-svh items-center overflow-hidden px-5 pt-16">
      <motion.div aria-hidden style={{ y: glowY }} className="absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-amber/25 blur-[120px]">
        <motion.div className="h-full w-full rounded-full bg-amber/20" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>
      <motion.div aria-hidden style={{ y: glow2Y }} className="absolute -bottom-40 left-0 h-[380px] w-[380px] rounded-full bg-copper/20 blur-[110px]" />
      <div className="relative mx-auto w-full max-w-6xl">
        <motion.h1 initial="hidden" animate="show" transition={{ staggerChildren: 0.15 }}
          className="font-display text-5xl font-semibold leading-[0.95] min-[400px]:text-6xl sm:text-7xl md:text-9xl">
          <span className="block overflow-hidden pb-2"><motion.span variants={line} className="block">Bar do</motion.span></span>
          <span className="block overflow-hidden pb-2"><motion.span variants={line} className="block">Delegado</motion.span></span>
        </motion.h1>
        <motion.p {...fade(0.7)} className="mt-8 max-w-md text-lg text-cream/75">{siteConfig.tagline}</motion.p>
        <motion.div {...fade(0.9)} className="mt-10 flex flex-wrap gap-4">
          <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#cardapio" className="rounded-full bg-amber px-7 py-3.5 font-semibold text-bg transition-colors hover:bg-copper hover:text-cream">Ver cardápio</motion.a>
          <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#pedido" className="rounded-full border border-cream/30 px-7 py-3.5 font-semibold transition-colors hover:border-amber hover:text-amber">Fazer pedido</motion.a>
        </motion.div>
      </div>
    </section>
  );
}