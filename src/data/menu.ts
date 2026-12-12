// Carta de Bajón de la Sol. Toda la interfaz se genera desde este arreglo.
// Nombres y precios transcritos de la carta actual del local (public/images).

import type { FoodIconName } from "@/components/FoodIcon";

export type Protein = "carne" | "lomo" | "pollo";

export const PROTEINS: { id: Protein; label: string }[] = [
  { id: "carne", label: "Carne" },
  { id: "lomo", label: "Lomo" },
  { id: "pollo", label: "Pollo" },
];

export type SizeOption = { id: string; label: string; detail?: string };

/** Precio único, o un precio por tamaño (en el orden de `Category.sizes`). */
export type Price = number | number[];

export type Product = {
  id: string;
  name: string;
  description?: string;
  price?: Price;
  /** Precios por proteína. Si una proteína no está, el producto no se ofrece con ella. */
  prices?: Partial<Record<Protein, Price>>;
  /** Elección sin costo (ej. preparación de una promo). */
  options?: { label: string; values: string[] };
  badge?: "popular" | "nuevo";
  /** Clave de la foto en src/assets/promos (solo promociones). */
  image?: string;
  /** Ilustración del producto (grilla y carrito). Si falta, se usa la de la categoría. */
  icon?: FoodIconName;
  /** Ingredientes dibujados bajo la descripción, para entender la preparación de un vistazo. */
  ingredients?: FoodIconName[];
  /** Ingredientes que son la base del producto y no se pueden quitar (el resto se toca para pedirlo "sin"). */
  fixed?: FoodIconName[];
};

export type Category = {
  id: string;
  title: string;
  hasProteinSelector?: boolean;
  layout?: "list" | "grid" | "carousel";
  icon?: FoodIconName;
  /** Ayuda corta bajo el título de la sección. */
  hint?: string;
  sizes?: SizeOption[];
  /** Prefijo del nombre en el pedido: "Churrasco" + "Italiano". */
  namePrefix?: string;
  products: Product[];
};

const HOTDOG_SIZES: SizeOption[] = [
  { id: "normal", label: "Normal", detail: "15 cm" },
  { id: "gigante", label: "Gigante", detail: "25 cm" },
  { id: "xl", label: "XL", detail: "40 cm" },
];

const CHURRASCO_PREP = { label: "Preparación", values: ["Italiano", "Queso", "Chacarero", "Palta", "Tomate"] };
const VIENESA_PREP = { label: "Preparación", values: ["Italiano", "Completo", "Palta"] };

const D = {
  italiano: "Tomate, palta y mayo",
  completo: "Tomate, chucrut, americana y mayo",
  palta: "Palta y mayo",
  tomate: "Tomate y mayo",
  luco: "Con queso fundido",
  dinamico: "Tomate, palta, americana, chucrut y mayo",
  chacarero: "Tomate, poroto verde y ají verde",
  brasileno: "Palta y queso",
  pobreton: "Papas fritas, cebolla y huevo frito",
  soloCarne: "Solo la proteína, sin agregados",
};

// Mismos ingredientes que D, dibujados. El italiano va en el orden de la bandera: verde, blanco y rojo.
const I: Record<keyof typeof D, FoodIconName[]> = {
  italiano: ["palta", "mayo", "tomate"],
  completo: ["tomate", "chucrut", "americana", "mayo"],
  palta: ["palta", "mayo"],
  tomate: ["tomate", "mayo"],
  luco: ["queso"],
  dinamico: ["tomate", "palta", "americana", "chucrut", "mayo"],
  chacarero: ["tomate", "porotoVerde", "ajiVerde"],
  brasileno: ["palta", "queso"],
  pobreton: ["papas", "cebolla", "huevo"],
  soloCarne: [],
};

// Lo que le da el nombre a la preparación no se puede quitar (un "Palta" sin palta no tiene sentido).
const F: Partial<Record<keyof typeof D, FoodIconName[]>> = {
  palta: ["palta"],
  tomate: ["tomate"],
  luco: ["queso"],
};

const prep = (k: keyof typeof D) => ({ description: D[k], ingredients: I[k], fixed: F[k] });

export const MENU: Category[] = [
  {
    id: "promos",
    title: "Promos",
    layout: "carousel",
    products: [
      {
        id: "promo-churrasco", icon: "churrasco",
        name: "Promo churrasco",
        description: "Elige la proteína y la preparación",
        prices: { carne: 7400, lomo: 6500, pollo: 6500 },
        options: CHURRASCO_PREP,
        image: "as",
      },
      { id: "promo-pobreton", icon: "churrasco", name: "Promo churrasco pobretón", ...prep("pobreton"), price: 9000, image: "churrascos" },
      {
        id: "promo-churrasco-hamburguesa", icon: "burger",
        name: "Promo churrasco + hamburguesa",
        description: "Incluye lata y papas fritas",
        price: 7400,
        options: CHURRASCO_PREP,
        image: "hamburguesas",
      },
      {
        id: "promo-familiar", icon: "churrasco",
        name: "Promoción familiar",
        description: "4 promociones de churrasco + 2 italianos de regalo",
        price: 30500,
        image: "promociones",
      },
      { id: "promo-vienesa-normal", icon: "hotdog", name: "Promo vienesa normal", price: 3500, options: VIENESA_PREP, image: "vienesas" },
      { id: "promo-vienesa-gigante", icon: "hotdog", name: "Promo vienesa gigante + Express", price: 3300, options: VIENESA_PREP, image: "completos" },
    ],
  },
  {
    id: "hamburguesas",
    icon: "burger",
    title: "Hamburguesas",
    layout: "list",
    sizes: [
      { id: "unidad", label: "Unidad" },
      { id: "promo2x", label: "Promo 2x" },
    ],
    products: [
      {
        id: "mac-ana",
        ingredients: ["hamburguesa", "cheddar", "champinon", "papas", "cebollaCaramelizada", "tocino", "mayo", "salsaQueso"],
        fixed: ["hamburguesa"],
        name: "Mac-Ana",
        description:
          "Hamburguesa 185 g, queso cheddar, champiñones, papas fritas, cebolla caramelizada, tocino, mayo casera y salsa de queso",
        price: [5500, 10000],
        badge: "popular",
      },
      {
        id: "mac-troka",
        ingredients: ["hamburguesa", "cheddar", "porotoVerde", "cebollaCaramelizada", "tomate", "palta", "mayo"],
        fixed: ["hamburguesa"],
        name: "Mac-Troka",
        description: "Doble hamburguesa, queso cheddar, porotos verdes, cebolla caramelizada, tomate, palta y mayo casera",
        price: [5000, 8500],
      },
      {
        id: "mac-mary",
        ingredients: ["hamburguesa", "salsaQueso", "lechuga", "cheddar", "pepinillo", "aceituna", "mayo"],
        fixed: ["hamburguesa"],
        name: "Mac-Mary",
        description: "Hamburguesa, salsa de queso, lechuga, queso cheddar, pepinillos, aceitunas y mayo casera",
        price: [4500, 7000],
      },
      {
        id: "mac-anto",
        ingredients: ["hamburguesa", "bbq", "tocino", "cheddar", "pepinillo", "mayo", "cebolla"],
        fixed: ["hamburguesa"],
        name: "Mac-Anto",
        description: "Hamburguesa, salsa barbecue, tocino, queso cheddar, pepinillos, mayo casera y cebolla morada",
        price: [4500, 7000],
      },
      {
        id: "italiana-queso",
        ingredients: ["hamburguesa", "tomate", "palta", "mayo"],
        fixed: ["hamburguesa"],
        name: "Italiana o Queso",
        description: "Hamburguesa, tomate, palta y mayo casera",
        price: [3500, 6000],
        options: { label: "Versión", values: ["Italiana", "Queso"] },
      },
    ],
  },
  {
    id: "vienesas",
    icon: "hotdog",
    title: "Vienesas",
    layout: "list",
    namePrefix: "Vienesa",
    sizes: HOTDOG_SIZES,
    products: [
      { id: "vienesa-italiano", name: "Italiano", ...prep("italiano"), price: [2200, 2800, 3800] },
      { id: "vienesa-completo", name: "Completo", ...prep("completo"), price: [2100, 2700, 3700] },
      { id: "vienesa-palta", name: "Palta", ...prep("palta"), price: [2200, 2800, 3800] },
      { id: "vienesa-dinamico", name: "Dinámico", ...prep("dinamico"), price: [2300, 2900, 3900] },
      { id: "vienesa-chaparrita", name: "Chaparrita", price: [2200, 2800, 3300] },
    ],
  },
  {
    id: "as",
    icon: "as",
    title: "As",
    layout: "list",
    namePrefix: "As",
    hasProteinSelector: true,
    sizes: HOTDOG_SIZES,
    products: [
      {
        id: "as-italiano",
        name: "Italiano",
        ...prep("italiano"),
        prices: { carne: [3500, 4300, 6500], lomo: [2800, 3600, 5700], pollo: [2800, 3600, 5700] },
      },
      {
        id: "as-luco",
        name: "Luco",
        ...prep("luco"),
        prices: { carne: [3500, 4300, 6500], lomo: [2800, 3600, 5700], pollo: [2800, 3600, 5700] },
      },
      {
        id: "as-palta",
        name: "Palta",
        ...prep("palta"),
        prices: { carne: [3500, 4300, 6500], lomo: [2800, 3600, 5700], pollo: [2800, 3600, 5700] },
      },
      {
        id: "as-tomate",
        name: "Tomate",
        ...prep("tomate"),
        prices: { carne: [3300, 4100, 6400], lomo: [2700, 3400, 5500], pollo: [2700, 3400, 5500] },
      },
      {
        id: "as-dinamico",
        name: "Dinámico",
        ...prep("dinamico"),
        prices: { carne: [3800, 4500, 6800], lomo: [3200, 3700, 5800], pollo: [3200, 3700, 5800] },
      },
      {
        id: "as-chacarero",
        name: "Chacarero",
        ...prep("chacarero"),
        prices: { carne: [3500, 4300, 6500], lomo: [2800, 3600, 5700], pollo: [2800, 3600, 5700] },
      },
      {
        id: "as-brasileno",
        name: "Brasileño",
        ...prep("brasileno"),
        prices: { carne: [3800, 4500, 6800], lomo: [3000, 3700, 5800], pollo: [3000, 3700, 5800] },
      },
    ],
  },
  {
    id: "churrascos",
    icon: "churrasco",
    title: "Churrascos",
    layout: "list",
    namePrefix: "Churrasco",
    hasProteinSelector: true,
    products: [
      { id: "churrasco-solo-carne", name: "Solo carne", ...prep("soloCarne"), prices: { carne: 3000, lomo: 3000, pollo: 3000 } },
      { id: "churrasco-italiano", name: "Italiano", ...prep("italiano"), prices: { carne: 4200, lomo: 4000, pollo: 4000 } },
      { id: "churrasco-completo", name: "Completo", ...prep("completo"), prices: { pollo: 4000 } },
      { id: "churrasco-luco", name: "Luco", ...prep("luco"), prices: { carne: 4200, lomo: 4000, pollo: 4000 } },
      { id: "churrasco-palta", name: "Palta", ...prep("palta"), prices: { carne: 4200, lomo: 4000 } },
      { id: "churrasco-tomate", name: "Tomate", ...prep("tomate"), prices: { carne: 4200, lomo: 4000, pollo: 4000 } },
      { id: "churrasco-dinamico", name: "Dinámico", ...prep("dinamico"), prices: { carne: 4500, lomo: 4200, pollo: 4200 } },
      { id: "churrasco-chacarero", name: "Chacarero", ...prep("chacarero"), prices: { carne: 4200, lomo: 4000, pollo: 4000 } },
      { id: "churrasco-brasileno", name: "Brasileño", ...prep("brasileno"), prices: { carne: 4500, lomo: 4200, pollo: 4200 } },
      { id: "churrasco-george", name: "George", prices: { carne: 3500, lomo: 3500, pollo: 3500 } },
      { id: "churrasco-goliat", name: "Goliat", prices: { carne: 4500, lomo: 4300, pollo: 4300 } },
      { id: "churrasco-pobreton", name: "Pobretón", ...prep("pobreton"), prices: { carne: 4900, lomo: 4500, pollo: 4500 } },
    ],
  },
  {
    id: "papas",
    icon: "papas",
    title: "Papas",
    layout: "list",
    sizes: [
      { id: "mediana", label: "Mediana" },
      { id: "grande", label: "Grande" },
    ],
    products: [
      { id: "papas-naturales", ingredients: ["papas"], fixed: ["papas"], name: "Papas naturales", description: "Papas fritas", price: [3500, 4500] },
      { id: "salchipapa", ingredients: ["papas", "vienesa"], fixed: ["papas", "vienesa"], name: "Salchipapa", description: "Papas fritas con vienesa", price: [4000, 5000] },
    ],
  },
  {
    id: "bebidas",
    icon: "lata",
    title: "Bebidas",
    layout: "grid",
    products: [
      { id: "lata", icon: "lata", name: "Lata 350 cc", price: 1550 },
      { id: "express", icon: "express", name: "Bebida Express", price: 900 },
      { id: "bebida-1-0", icon: "botella1", name: "Bebida 1,0 L", price: 2000 },
      { id: "bebida-1-5", icon: "botella15", name: "Bebida 1,5 L", price: 2500 },
      { id: "bebida-2-5", icon: "botella25", name: "Bebida 2,5 L", price: 3300 },
      { id: "bebida-3-0", icon: "botella3", name: "Bebida 3,0 L", price: 3500 },
      { id: "jugo", icon: "jugo", name: "Jugo individual", price: 1500 },
      { id: "energetica", icon: "energetica", name: "Energética", price: 2000 },
      { id: "agua", icon: "agua", name: "Agua mineral", price: 1000 },
      { id: "te", icon: "te", name: "Té", price: 700 },
      { id: "cafe", icon: "cafe", name: "Café", price: 1000 },
    ],
  },
  {
    id: "agregados",
    icon: "palta",
    title: "Agregados",
    layout: "grid",
    namePrefix: "Agregado",
    hint: "Toca «Agregar» en lo que le quieras sumar a tu pedido. Si va en un producto en particular, cuéntanos en la nota (ej: «la palta para el italiano»).",
    products: [
      { id: "agregado-palta", icon: "palta", name: "Palta", price: 800 },
      { id: "agregado-tocino", icon: "tocino", name: "Tocino", price: 800 },
      { id: "agregado-queso-cheddar", icon: "cheddar", name: "Queso cheddar", price: 1000 },
      { id: "agregado-queso-normal", icon: "queso", name: "Queso normal", price: 1000 },
      { id: "agregado-champinon", icon: "champinon", name: "Champiñón", price: 800 },
      { id: "agregado-cebolla-caramelizada", icon: "cebollaCaramelizada", name: "Cebolla caramelizada", price: 600 },
      { id: "agregado-cebolla-cruda", icon: "cebolla", name: "Cebolla cruda", price: 500 },
      { id: "agregado-tomate", icon: "tomate", name: "Tomate", price: 600 },
      { id: "agregado-lechuga", icon: "lechuga", name: "Lechuga", price: 500 },
      { id: "agregado-pepinillos", icon: "pepinillo", name: "Pepinillos", price: 500 },
      { id: "agregado-choclo", icon: "choclo", name: "Choclo", price: 600 },
      { id: "agregado-poroto-verde", icon: "porotoVerde", name: "Poroto verde", price: 800 },
      { id: "agregado-vienesa", icon: "vienesa", name: "Vienesa", price: 800 },
      { id: "agregado-carne", icon: "carne", name: "Carne", price: 2000 },
      { id: "agregado-hamburguesa", icon: "hamburguesa", name: "Hamburguesa", price: 2000 },
    ],
  },
];

// ---------- utilidades ----------

/** ¿Tiene algún ingrediente que se pueda quitar ("sin mayo")? */
export const isCustomizable = (p: Product) => !!p.ingredients?.some((i) => !p.fixed?.includes(i));

/** Primer producto de la carta (en las listas) donde se muestra la demostración de "toca para quitar". */
export const COACH_PRODUCT_ID = MENU.filter((c) => (c.layout ?? "list") === "list")
  .flatMap((c) => c.products)
  .find(isCustomizable)?.id;

/** Cantidad de productos disponibles por proteína (para el contador del título). */
export function countByProtein(category: Category): Record<Protein | "all", number> {
  const count = (p: Protein) => category.products.filter((x) => !x.prices || x.prices[p] !== undefined).length;
  return { all: category.products.length, carne: count("carne"), lomo: count("lomo"), pollo: count("pollo") };
}
