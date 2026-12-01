import { MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Location() {
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.name + " " + siteConfig.address)}`;
  return (
    <section id="local" className="px-5 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl md:text-5xl">Onde estamos</h2>
          <p className="mt-6 flex items-center gap-3"><MapPin className="text-amber" />{siteConfig.address}</p>
          <a href={maps} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block rounded-full border border-cream/30 px-6 py-3 transition hover:border-amber hover:text-amber">Abrir no mapa</a>
        </div>
        <div>
          <h3 className="flex items-center gap-3 font-display text-2xl"><Clock className="text-amber" />Horários</h3>
          <p className="mt-1 text-sm text-cream/50">Horários de exemplo.</p>
          <dl className="mt-5 divide-y divide-white/10">
            {siteConfig.hours.map((h) => <div key={h.days} className="flex justify-between py-3"><dt>{h.days}</dt><dd className="text-cream/70">{h.time}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}