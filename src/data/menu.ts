import { MenuItem } from "@/types";

// ITENS E PREÇOS FICTÍCIOS: substitua pelos reais
export const menuItems: MenuItem[] = [
  { id: "p1", name: "Calabresa Acebolada", description: "Calabresa artesanal na chapa com cebola dourada.", price: 32, category: "petiscos" },
  { id: "p2", name: "Bolinho de Carne Seca", description: "Crocantes por fora, macios por dentro. 8 unidades.", price: 28, category: "petiscos" },
  { id: "p3", name: "Mandioca Frita", description: "Palitos dourados com molho da casa.", price: 24, category: "petiscos" },

  { id: "po1", name: "Carne de Sol com Macaxeira", description: "Carne de sol desfiada, macaxeira e manteiga de garrafa.", price: 65, category: "porcoes" },
  { id: "po2", name: "Tilápia Frita", description: "Porção para 2 pessoas com limão e vinagrete.", price: 72, category: "porcoes" },
  { id: "po3", name: "Fritas com Cheddar e Bacon", description: "Batata crocante coberta com cheddar e bacon.", price: 38, category: "porcoes" },

  { id: "d1", name: "Caipirinha de Limão", description: "Cachaça, limão, açúcar e gelo.", price: 18, category: "drinks" },
  { id: "d2", name: "Gin Tônica", description: "Gin, tônica e especiarias.", price: 26, category: "drinks" },
  { id: "d3", name: "Moscow Mule", description: "Vodka, gengibre e limão em caneca de cobre.", price: 28, category: "drinks" },

  { id: "c1", name: "Cerveja Long Neck", description: "Consulte as marcas disponíveis.", price: 9, category: "cervejas" },
  { id: "c2", name: "Cerveja 600ml", description: "Bem gelada.", price: 14, category: "cervejas" },
  { id: "c3", name: "Chopp 300ml", description: "Cremoso e na temperatura certa.", price: 10, category: "cervejas" },

  { id: "b1", name: "Refrigerante Lata", description: "Diversos sabores.", price: 6, category: "bebidas" },
  { id: "b2", name: "Suco Natural", description: "Sabores da estação.", price: 10, category: "bebidas" },
  { id: "b3", name: "Água Mineral", description: "Com ou sem gás.", price: 4, category: "bebidas" },
];

export const categoryLabels: Record<string, string> = {
  petiscos: "Petiscos",
  porcoes: "Porções",
  drinks: "Drinks",
  cervejas: "Cervejas",
  bebidas: "Bebidas",
};