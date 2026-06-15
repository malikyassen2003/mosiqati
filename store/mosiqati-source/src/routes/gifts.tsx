import { createFileRoute, Link } from "@tanstack/react-router";
import { Gift, Ticket, Music, Heart, ShoppingBag } from "lucide-react";
import { PageShell } from "@/components/Layout";

export const Route = createFileRoute("/gifts")({
  head: () => ({
    meta: [
      { title: "الهدايا — موسيقاتي" },
      { name: "description", content: "هدايا موسيقية مميزة: اكسسوارات وكوبونات لعشاق الموسيقى." },
      { property: "og:title", content: "الهدايا — موسيقاتي" },
      { property: "og:description", content: "هدايا موسيقية لكل المناسبات." },
    ],
  }),
  component: Gifts,
});

const giftItems = [
  { icon: Ticket, title: "كوبون هدية 100 د.أ", desc: "هدية مرنة يختارها بنفسه", price: "100 د.أ" },
  { icon: Ticket, title: "كوبون هدية 250 د.أ", desc: "مناسب لأي مناسبة", price: "250 د.أ" },
  { icon: Ticket, title: "كوبون هدية 500 د.أ", desc: "للموسيقيين الجادين", price: "500 د.أ" },
  { icon: Music, title: "حزمة اكسسوارات العود", desc: "ريشات، أوتار، حقيبة فاخرة", price: "180 د.أ" },
  { icon: Music, title: "حزمة بداية القيثارة", desc: "ريشات، حزام، موالف ذكي", price: "220 د.أ" },
  { icon: Heart, title: "علبة هدية أنيقة", desc: "تغليف مميز + بطاقة تهنئة", price: "45 د.أ" },
];

function Gifts() {
  return (
    <PageShell>
      <section className="border-b border-border py-16" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">
          <Gift className="mx-auto h-12 w-12 text-primary" />
          <h1 className="mt-4 text-4xl font-black md:text-5xl">هدايا للموسيقيين</h1>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">اختر هدية لا تُنسى لمن تحب — من اكسسوارات صغيرة إلى كوبونات بقيم متعددة.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {giftItems.map((g) => (
            <div key={g.title} className="group rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <g.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{g.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{g.desc}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-lg font-black text-primary">{g.price}</span>
                <Link to="/shop" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-transform hover:scale-105">
                  <ShoppingBag className="h-3.5 w-3.5" /> تسوق الآن
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}