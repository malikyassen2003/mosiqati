import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/data/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "المتجر — موسيقاتي" },
      { name: "description", content: "تصفح آلات موسيقاتي: عود، قيثارات، بيانو، درمز، طبول ومعدات استوديو." },
      { property: "og:title", content: "المتجر — موسيقاتي" },
      { property: "og:description", content: "تصفح كل الآلات الموسيقية." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [cat, setCat] = useState("الكل");
  const filtered = cat === "الكل" ? products : products.filter((p) => p.category === cat);
  return (
    <PageShell>
      <section className="border-b border-border bg-secondary/30 py-14">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">
          <h1 className="text-4xl font-black md:text-5xl">المتجر</h1>
          <p className="mt-3 text-muted-foreground">اختر آلتك المفضلة من تشكيلة واسعة</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-5 py-2 text-sm font-bold transition-all ${
                cat === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </PageShell>
  );
}