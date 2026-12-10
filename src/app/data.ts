export type Dish = { name: string; price: number; image: string };

export const dishes: Dish[] = [
  { name: "Хинкали", price: 48000, image: "/images/khinkali.jpg" },
  { name: "Ажарча хачапури", price: 68000, image: "/images/adjarian-khachapuri.jpg" },
  { name: "Шашлик", price: 62000, image: "/images/shashlik.jpg" },
  { name: "Чахохбили", price: 55000, image: "/images/chakhokhbili.jpg" },
  { name: "Пхали", price: 32000, image: "/images/pkhali.jpg" },
  { name: "Чурчхела", price: 18000, image: "/images/churchkhela.jpg" },
];

export const instagramImages = [
  "/images/khinkali.jpg",
  "/images/adjarian-khachapuri.jpg",
  "/images/shashlik.jpg",
  "/images/wine.jpg",
  "/images/pkhali.jpg",
];

export const INSTAGRAM_URL = "https://www.instagram.com/tema.rest.navoi/";
export const MAP_URL =
  "https://yandex.ru/maps/?pt=65.375869,40.093731&z=16&l=map";

/** 48000 -> "48 000 сўм" (narrow no-break space as thousands separator). */
export function formatPrice(price: number): string {
  const s = String(Math.round(price)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${s} сўм`;
}
