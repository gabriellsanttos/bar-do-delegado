import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

// Versões recentes do lucide-react removeram ícones de marcas, então o logo do Instagram é um SVG próprio.
function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 pb-28 pt-12 md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <p className="font-display text-2xl">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-cream/60">{siteConfig.address}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <a className="flex items-center gap-2 hover:text-amber" href={`https://wa.me/${siteConfig.whatsapp}`}><MessageCircle size={16} />{siteConfig.whatsappDisplay}</a>
          <a className="flex items-center gap-2 hover:text-amber" href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer"><InstagramIcon />@{siteConfig.instagram}</a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-cream/50">{siteConfig.legalNotice} © 2026 {siteConfig.name}.</p>
    </footer>
  );
}