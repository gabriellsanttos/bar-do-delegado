import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Gallery } from "@/components/sections/Gallery";
import { Menu } from "@/components/sections/Menu";
import { Order } from "@/components/sections/Order";
import { Review } from "@/components/sections/Review";
import { Location } from "@/components/sections/Location";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Reveal><Gallery /></Reveal>
        <Reveal><Menu /></Reveal>
        <Reveal><Order /></Reveal>
        <Reveal><Review /></Reveal>
        <Reveal><Location /></Reveal>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}