import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ShoppingBag, Music, Truck, ShieldCheck, Headphones, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { PageShell } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "موسيقاتي — متجر الآلات الموسيقية الأول" },
      { name: "description", content: "اكشف عالم الآلات الموسيقية في متجر واحد: عود، قيثارات، بيانو، درمز، طبول ومعدات استوديو." },
      { property: "og:title", content: "موسيقاتي — متجر الآلات الموسيقية" },
      { property: "og:description", content: "اكشف عالم الآلات الموسيقية في متجر واحد." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
              <Sparkles className="h-4 w-4" /> متجر الموسيقى الأول
            </span>
            <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              اكشف عالم <span className="text-primary">الآلات الموسيقية</span> في متجر واحد
            </h1>
            <p className="mt-5 text-lg text-muted-foreground">
              من العود التقليدي إلى أحدث معدات الاستوديو — كل ما تحتاجه ليرنّ صوتك بأفضل جودة وأفضل الأسعار.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-105">
                <ShoppingBag className="h-5 w-5" /> تسوق الآن
              </Link>
              <Link to="/offers" className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-7 py-3.5 text-base font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                شاهد العروض
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 text-center">
              <div><div className="text-2xl font-black text-primary">+500</div><div className="text-xs text-muted-foreground">منتج</div></div>
              <div><div className="text-2xl font-black text-primary">+10k</div><div className="text-xs text-muted-foreground">عميل سعيد</div></div>
              <div><div className="text-2xl font-black text-primary">24/7</div><div className="text-xs text-muted-foreground">دعم فني</div></div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl bg-primary/10 blur-3xl" />
            <img src={heroImg} alt="آلات موسيقية" width={1600} height={1024} className="relative rounded-3xl shadow-[var(--shadow-soft)]" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { icon: Truck, title: "شحن مجاني", desc: "للطلبات فوق 500 د.أ" },
            { icon: ShieldCheck, title: "ضمان أصلي", desc: "سنتان على جميع المنتجات" },
            { icon: Headphones, title: "دعم متخصص", desc: "فريق من الموسيقيين" },
            { icon: Music, title: "أصناف متنوعة", desc: "كل ما يخطر ببالك" },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-6 text-center transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
              <f.icon className="mx-auto h-8 w-8 text-primary" />
              <h3 className="mt-3 font-bold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-black md:text-4xl">الأكثر مبيعاً</h2>
            <p className="mt-2 text-muted-foreground">اختياراتنا المفضلة لهذا الموسم</p>
          </div>
          <Link to="/shop" className="text-sm font-bold text-primary hover:underline">عرض الكل ←</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="overflow-hidden rounded-3xl p-10 text-center text-primary-foreground md:p-16" style={{ background: "var(--gradient-primary)" }}>
          <Music className="mx-auto h-12 w-12" />
          <h2 className="mt-4 text-3xl font-black md:text-5xl">ابدأ رحلتك الموسيقية اليوم</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg opacity-90">انضم لآلاف الموسيقيين الذين اختاروا موسيقاتي بثقة</p>
          <Link to="/shop" className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-8 py-4 text-base font-bold text-primary transition-transform hover:scale-105">
            <ShoppingBag className="h-5 w-5" /> تسوق الآن
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
