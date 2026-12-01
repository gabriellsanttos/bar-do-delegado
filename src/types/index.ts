export type MenuCategory =
  | "petiscos"
  | "porcoes"
  | "drinks"
  | "cervejas"
  | "bebidas";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image?: string; // caminho em /public/images
}

export type OrderType = "local" | "retirada" | "entrega";