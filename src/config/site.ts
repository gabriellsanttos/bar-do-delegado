export const siteConfig = {
  name: "Bar do Delegado",
  // Troque pelo endereço real quando publicar (ou defina NEXT_PUBLIC_SITE_URL na Vercel)
url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Boa comida, bebida gelada e a melhor companhia.",
  description:
    "Bar do Delegado: petiscos, porções, drinks e cervejas geladas. Faça seu pedido pelo WhatsApp.",

  // Formato internacional: 55 + DDD + número
  whatsapp: "5588994504495",
  whatsappDisplay: "(88) 99450-4495",

  instagram: "bardodelegado_",
  instagramUrl: "https://instagram.com/bardodelegado_",

  address: "R. Manuel Duarte de Oliveira",
  // TODO: adicionar número, bairro e cidade

  // HORÁRIOS FICTÍCIOS: substitua pelos reais
  hours: [
    { days: "Terça a quinta", time: "17h às 23h" },
    { days: "Sexta e sábado", time: "17h à 1h" },
    { days: "Domingo", time: "12h às 22h" },
    { days: "Segunda", time: "Fechado" },
  ],

  legalNotice:
    "Venda proibida para menores de 18 anos. Beba com moderação.",
};