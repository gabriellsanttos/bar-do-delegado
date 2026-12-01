import Image from "next/image";

// Para usar suas fotos: coloque em /public/images e preencha "src" (ex.: "/images/bar-1.jpg")
const photos: { src?: string; alt: string; span: string }[] = [
  { alt: "Ambiente do bar à noite", span: "col-span-2 md:row-span-2" },
  { alt: "Petiscos na mesa", span: "" },
  { alt: "Drinks no balcão", span: "" },
  { alt: "Cervejas geladas", span: "" },
  { alt: "Clientes à mesa", span: "" },
];

export function Gallery() {
  return (
    <section id="galeria" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl md:text-5xl">O ambiente</h2>
        <div className="mt-10 grid auto-rows-[200px] grid-cols-2 gap-3 md:grid-cols-4">
          {photos.map((p) => (
            <div key={p.alt} className={`relative overflow-hidden rounded-2xl border border-white/10 bg-surface ${p.span}`}>
              {p.src ? <Image src={p.src} alt={p.alt} fill loading="lazy" sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
                : <div className="flex h-full items-end bg-gradient-to-br from-surface to-copper/20 p-4 text-sm text-cream/50">Foto: {p.alt}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}