import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, ShoppingBag, Percent } from "lucide-react";
import { PageShell } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "العروض الخاصة — موسيقاتي" },
      { name: "description", content: "تخفيضات وباقات حصرية على الآلات الموسيقية." },
      { property: "og:title", content: "العروض الخاصة — موسيقاتي" },
      { property: "og:description", content: "أفضل عروض موسيقاتي هذا الموسم." },
    ],
  }),
  component: Offers,
});

function Offers() {
  const onSale = products.filter((p) => p.oldPrice);
  return (
    <PageShell>
      <section className="relative overflow-hidden border-b border-border" style={{ background: "var(--gradient-primary)" }}>
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-primary-foreground md:px-8">
          <Flame className="mx-auto h-12 w-12" />
          <h1 className="mt-4 text-4xl font-black md:text-5xl">العروض الخاصة</h1>
          <p className="mx-auto mt-3 max-w-2xl opacity-90">خصومات حصرية تصل إلى 30% على أفضل المنتجات — لفترة محدودة فقط.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          {[
            { title: "باقة المبتدئ", desc: "قيثارة + اكسسوارات + كتاب تعليمي", off: "20%" },
            { title: "باقة الاستوديو", desc: "مايك + سماعات + واجهة صوتية", off: "25%" },
            { title: "باقة العازف", desc: "عود + ريشات + حقيبة فاخرة", off: "15%" },
          ].map((b) => (
            <div key={b.title} className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card p-7">
              <Percent className="absolute -left-4 -top-4 h-24 w-24 text-primary/10" />
              <div className="relative">
                <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">خصم {b.off}</span>
                <h3 className="mt-4 text-xl font-bold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
                <Link to="/shop" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">
                  <ShoppingBag className="h-4 w-4" /> اطلب الآن
                </Link>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mb-6 text-2xl font-black">منتجات بأسعار مخفّضة</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {onSale.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </PageShell>
  );
}