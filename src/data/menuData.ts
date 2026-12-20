export type MenuCategory =
  | "todo"
  | "individual"
  | "combos"
  | "familiar"
  | "platillos"
  | "bases"
  | "litros"
  | "rollos";

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, "todo">;
  title: string;
  scriptTitle?: string;
  price: number;
  subtitle?: string;
  items?: string[];
  description: string;
  image: string;
  isFeatured?: boolean;
  priceUnit?: string;
}

export const RESTAURANT_INFO = {
  name: "Jhon's Wok",
  tagline: "China Express",
  phoneDisplay: "644 407 6970",
  phoneHref: "tel:+526444076970",
  whatsappNumber: "526444076970",
  address: "Calle Otancahui #1353 casi esquina con 200, Ciudad Obregón, Mexico",
  mapsUrl: "https://maps.app.goo.gl/GXwL39K49TCNiKC1A",
  originalMenuImage: "/assets/aistudio/menudic2026_93dbcadd.jpg",
  logoWhite: "/assets/extracted/jhons-wok-logo-white.png",
  logoDark: "/assets/extracted/jhons-wok-logo-dark.png",
  wokMarkDark: "/assets/extracted/wok-mark-dark.png",
  wokMarkWhite: "/assets/extracted/wok-mark-white.png",
};

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hola Jhon's Wok, me gustaría consultar información o realizar un pedido.";
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export const ASSETS = {
  comboPlate: "/assets/extracted/plate-combo.png",
  orangeChicken: "/assets/extracted/plate-orange.jpg",
  familiarPlate: "/assets/extracted/plate-familiar.jpg",
  chowMeinPlate: "/assets/extracted/plate-chowmein.jpg",
  enchiladoPlate: "/assets/extracted/plate-enchilado.jpg",
};

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "todo", label: "Todo el Menú" },
  { id: "individual", label: "Wok Individual" },
  { id: "combos", label: "Paquetes Wok" },
  { id: "familiar", label: "Familiar" },
  { id: "platillos", label: "Platillos" },
  { id: "bases", label: "Bases" },
  { id: "litros", label: "Litros" },
  { id: "rollos", label: "Rollos" },
];

export const INDIVIDUAL_COMBOS: MenuItem[] = [
  {
    id: "wok-individual",
    category: "individual",
    title: "Wok",
    scriptTitle: "Individual",
    subtitle: "1 BASE + 1 PLATILLO",
    price: 120,
    description:
      "Plato individual recién servido con tu base favorita (Arroz, Chop Suey o Chow Mein) y 1 platillo de tu elección.",
    items: ["1 base a elegir (Arroz, Chop Suey o Chow Mein)", "1 platillo a elegir de nuestra lista"],
    image: ASSETS.comboPlate,
    isFeatured: true,
  },
  {
    id: "wok-individual-especial",
    category: "individual",
    title: "Wok",
    scriptTitle: "Individual Especial",
    subtitle: "1 BASE + 2 PLATILLOS",
    price: 160,
    description:
      "Para un apetito grande: elige 1 base caliente acompañada de 2 platillos distintos en un solo plato.",
    items: ["1 base a elegir (Arroz, Chop Suey o Chow Mein)", "2 platillos a elegir de nuestra lista"],
    image: ASSETS.chowMeinPlate,
    isFeatured: true,
  },
];

export const WOK_COMBOS: MenuItem[] = [
  {
    id: "wok-1",
    category: "combos",
    title: "Wok 1",
    price: 205,
    items: ["ARROZ", "CHOW MEIN", "RES C/ BRÓCOLI", "COMBINACIÓN CHINA"],
    description:
      "Paquete completo que combina nuestras dos bases más pedidas con Res con Brócoli y Combinación China.",
    image: ASSETS.chowMeinPlate,
    isFeatured: true,
  },
  {
    id: "wok-2",
    category: "combos",
    title: "Wok 2",
    price: 210,
    items: ["ARROZ", "CHOP SUEY", "RES C/ BRÓCOLI", "POLLO A LA NARANJA"],
    description:
      "El equilibrio favorito entre el clásico Arroz y Chop Suey con Res con Brócoli y el dulce crujiente del Pollo a la Naranja.",
    image: ASSETS.comboPlate,
    isFeatured: true,
  },
  {
    id: "wok-3",
    category: "combos",
    title: "Wok 3",
    price: 215,
    items: ["ARROZ", "CHOW MEIN", "POLLO A LA NARANJA", "POLLO BORRACHO"],
    description:
      "Doble sabor de pollo: Pollo a la Naranja y Pollo Borracho servidos con Arroz y Chow Mein.",
    image: ASSETS.orangeChicken,
    isFeatured: true,
  },
];

export const FAMILIAR_COMBO: MenuItem = {
  id: "wok-familiar",
  category: "familiar",
  title: "Wok",
  scriptTitle: "Familiar",
  subtitle: "2 BASES + 2 PLATILLOS + ROLLITO (DOS PLATOS)",
  price: 390,
  items: [
    "2 bases a elegir",
    "2 platillos a elegir",
    "Rollito primavera",
    "Porción servida en dos platos",
  ],
  description:
    "Ideal para compartir en casa. Incluye 2 bases, 2 platillos de tu elección y rollito, presentado en dos platos generosos.",
  image: ASSETS.familiarPlate,
  isFeatured: true,
};

export const PLATILLOS: MenuItem[] = [
  {
    id: "pollo-naranja",
    category: "platillos",
    title: "POLLO A LA NARANJA",
    price: 115,
    priceUnit: "Orden",
    description:
      "Trocitos de pollo crujiente bañados en nuestra salsa cítrica de naranja dulce y aromática.",
    image: ASSETS.orangeChicken,
  },
  {
    id: "pollo-enchilado",
    category: "platillos",
    title: "POLLO ENCHILADO",
    price: 115,
    priceUnit: "Orden",
    description:
      "Pollo salteado al wok con chiles verdes, cebolla y un toque picante al estilo oriental.",
    image: ASSETS.enchiladoPlate,
  },
  {
    id: "res-brocoli",
    category: "platillos",
    title: "RES C/ BRÓCOLI",
    price: 115,
    priceUnit: "Orden",
    description:
      "Tiernas láminas de res y arbolitos de brócoli fresco en salsa oscura de soya y jengibre.",
    image: ASSETS.comboPlate,
  },
  {
    id: "combinacion-china",
    category: "platillos",
    title: "COMBINACIÓN CHINA",
    price: 115,
    priceUnit: "Orden",
    description:
      "Mezcla clásica de carnes y vegetales salteados a fuego alto con la sazón de la casa.",
    image: ASSETS.familiarPlate,
  },
  {
    id: "pollo-borracho",
    category: "platillos",
    title: "POLLO BORRACHO",
    price: 115,
    priceUnit: "Orden",
    description:
      "Pollo jugoso en salsa caramelizada y especiada, un clásico favorito para acompañar con arroz.",
    image: ASSETS.chowMeinPlate,
  },
  {
    id: "pollo-hongo",
    category: "platillos",
    title: "POLLO CON HONGO",
    price: 115,
    priceUnit: "Orden",
    description:
      "Tiras suaves de pollo cocinadas con champiñones salteados y salsa ligera al wok.",
    image: ASSETS.enchiladoPlate,
  },
  {
    id: "pollo-almendrado",
    category: "platillos",
    title: "POLLO ALMENDRADO",
    price: 115,
    priceUnit: "Orden",
    description:
      "Pollo salteado con vegetales frescos y almendras doradas para un toque crujiente.",
    image: ASSETS.orangeChicken,
  },
];

export const BASES: MenuItem[] = [
  {
    id: "base-arroz",
    category: "bases",
    title: "ARROZ",
    price: 75,
    priceUnit: "Orden",
    description:
      "Arroz frito clásico salteado con cebollín, salsa de soya y sazón tradicional al wok.",
    image: ASSETS.familiarPlate,
  },
  {
    id: "base-chop-suey",
    category: "bases",
    title: "CHOP SUEY",
    price: 75,
    priceUnit: "Orden",
    description:
      "Verduras frescas salteadas con germinado de soya, zanahoria y apio al punto crujiente.",
    image: ASSETS.familiarPlate,
  },
  {
    id: "base-chow-mein",
    category: "bases",
    title: "CHOW MEIN",
    price: 75,
    priceUnit: "Orden",
    description:
      "Fideos orientales salteados al wok con vegetales y salsa de la casa.",
    image: ASSETS.chowMeinPlate,
  },
];

export const LITROS: MenuItem[] = [
  {
    id: "litro-pollo",
    category: "litros",
    title: "POLLO",
    price: 240,
    priceUnit: "Litro",
    description:
      "Presentación de 1 litro de tu platillo de pollo favorito para compartir en familia o reuniones.",
    image: ASSETS.orangeChicken,
  },
  {
    id: "litro-arroz",
    category: "litros",
    title: "ARROZ",
    price: 140,
    priceUnit: "Litro",
    description:
      "Litro de nuestro arroz frito recién preparado, ideal para acompañar cualquier platillo.",
    image: ASSETS.familiarPlate,
  },
  {
    id: "litro-chow-chop",
    category: "litros",
    title: "CHOW MEIN / CHOP SUEY",
    price: 180,
    priceUnit: "Litro",
    description:
      "Elige 1 litro completo de fideos Chow Mein o de vegetales salteados Chop Suey.",
    image: ASSETS.chowMeinPlate,
  },
  {
    id: "litro-res-brocoli",
    category: "litros",
    title: "RES C/ BRÓCOLI",
    price: 180,
    priceUnit: "Litro",
    description:
      "Presentación de 1 litro de res tierna salteada con brócoli fresco en salsa oriental.",
    image: ASSETS.comboPlate,
  },
  {
    id: "litro-combinacion-china",
    category: "litros",
    title: "COMBINACIÓN CHINA",
    price: 180,
    priceUnit: "Litro",
    description:
      "Presentación de 1 litro de nuestra Combinación China clásica lista para servir.",
    image: ASSETS.familiarPlate,
  },
];

export const ROLLOS: MenuItem[] = [
  {
    id: "rollo-primavera",
    category: "rollos",
    title: "ROLLO PRIMAVERA",
    price: 25,
    priceUnit: "Pieza",
    description:
      "Crujiente rollo primavera recién frito, relleno de vegetales sazonados al estilo oriental.",
    image: ASSETS.familiarPlate,
  },
  {
    id: "rollo-philadelphia",
    category: "rollos",
    title: "ROLLO PHILADELPHIA",
    price: 30,
    priceUnit: "Pieza",
    description:
      "Rollo dorado relleno con suave queso crema Philadelphia, ideal para acompañar tu Wok.",
    image: ASSETS.chowMeinPlate,
  },
];

export const ALL_MENU_ITEMS: MenuItem[] = [
  ...INDIVIDUAL_COMBOS,
  ...WOK_COMBOS,
  FAMILIAR_COMBO,
  ...PLATILLOS,
  ...BASES,
  ...LITROS,
  ...ROLLOS,
];

export const PHOTO_GALLERY = [
  {
    title: "Pollo a la Naranja",
    price: "$115",
    image: ASSETS.orangeChicken,
    targetId: "pollo-naranja",
    note: "Orden individual · Litro de pollo $240",
  },
  {
    title: "Wok Familiar",
    price: "$390",
    image: ASSETS.familiarPlate,
    targetId: "wok-familiar",
    note: "2 bases + 2 platillos + rollito (dos platos)",
  },
  {
    title: "Chow Mein & Wok 1",
    price: "$205",
    image: ASSETS.chowMeinPlate,
    targetId: "wok-1",
    note: "Arroz, Chow Mein, Res c/ Brócoli, Combinación China",
  },
  {
    title: "Pollo Enchilado",
    price: "$115",
    image: ASSETS.enchiladoPlate,
    targetId: "pollo-enchilado",
    note: "Salteado al wok con chiles y cebolla",
  },
];
