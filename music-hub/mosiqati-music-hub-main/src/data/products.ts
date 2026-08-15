import oud from "@/assets/oud.jpg";
import guitar from "@/assets/guitar.jpg";
import piano from "@/assets/piano.jpg";
import drums from "@/assets/drums.jpg";
import tabla from "@/assets/tabla.jpg";
import studio from "@/assets/studio.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: string;
};

export const products: Product[] = [
  { id: "oud-1", name: "عود عربي كلاسيكي", category: "آلات وترية", price: 1850, image: oud, badge: "الأكثر مبيعاً" },
  { id: "guitar-1", name: "قيثارة أكوستيك خشب الأرز", category: "قيثارات", price: 1290, oldPrice: 1490, image: guitar },
  { id: "piano-1", name: "بيانو رقمي 61 مفتاحاً", category: "بيانو ولوحات", price: 2450, image: piano, badge: "جديد" },
  { id: "drums-1", name: "طقم درمز احترافي", category: "درمز", price: 4990, oldPrice: 5500, image: drums },
  { id: "tabla-1", name: "طبلة شرقية فاخرة", category: "طبول", price: 620, image: tabla },
  { id: "studio-1", name: "حزمة معدات استوديو", category: "معدات استوديو", price: 3200, oldPrice: 3800, image: studio, badge: "عرض" },
];

export const categories = [
  "الكل",
  "آلات وترية",
  "قيثارات",
  "بيانو ولوحات",
  "درمز",
  "طبول",
  "معدات استوديو",
];