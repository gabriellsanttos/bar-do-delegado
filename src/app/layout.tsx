import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { CartProvider } from "@/components/cart/CartProvider";
import { MotionProvider } from "@/components/ui/MotionProvider";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const viewport: Viewport = { themeColor: "#100c09" };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  keywords: ["bar", "petiscos", "porções", "drinks", "cervejas", "Bar do Delegado"],
  alternates: { canonical: "/" },
  title: `${siteConfig.name} | Petiscos, drinks e cervejas geladas`,
  description: siteConfig.description,
  openGraph: { title: siteConfig.name, description: siteConfig.description, type: "website", locale: "pt_BR" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: "+" + siteConfig.whatsapp,
  address: { "@type": "PostalAddress", streetAddress: siteConfig.address, addressCountry: "BR" },
  sameAs: [siteConfig.instagramUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-amber focus:px-5 focus:py-2 focus:text-bg">Pular para o conteúdo</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider><CartProvider>{children}</CartProvider></MotionProvider></body>
    </html>
  );
}