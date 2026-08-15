import oudImg from "@/assets/oud.jpg";
import guitarImg from "@/assets/guitar.jpg";
import pianoImg from "@/assets/piano.jpg";
import drumsImg from "@/assets/drums.jpg";
import tablaImg from "@/assets/tabla.jpg";
import studioImg from "@/assets/studio.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  oldPrice?: number;
};

export const products: Product[] = [
  {
    id: "oud-1",
    name: "عود عربي كلاسيكي",
    category: "آلات وترية",
    price: 1850,
    image: oudImg,
    badge: "الأكثر مبيعاً",
  },
  {
    id: "guitar-1",
    name: "قيثارة أكوستيك خشب الأرز",
    category: "قيثارات",
    price: 1290,
    oldPrice: 1490,
    image: guitarImg,
  },
  {
    id: "piano-1",
    name: "بيانو رقمي 61 مفتاحاً",
    category: "بيانو ولوحات",
    price: 2450,
    image: pianoImg,
    badge: "جديد",
  },
  {
    id: "drums-1",
    name: "طقم درمز احترافي",
    category: "درمز",
    price: 4990,
    oldPrice: 5500,
    image: drumsImg,
  },
  {
    id: "tabla-1",
    name: "طبلة شرقية فاخرة",
    category: "طبول",
    price: 620,
    image: tablaImg,
  },
  {
    id: "studio-1",
    name: "حزمة معدات استوديو",
    category: "معدات استوديو",
    price: 3200,
    oldPrice: 3800,
    image: studioImg,
    badge: "عرض",
  },
];

export const categories = [
  "الكل",
  "آلات وترية",
  "قيثارات",
  "بيانو ولوحات",
  "درمز",
  "طبول",
  "معدات استوديو",
] as const;
