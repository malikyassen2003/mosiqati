import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Facebook, Instagram, MessageCircle, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/Layout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا — موسيقاتي" },
      { name: "description", content: "تواصل مع فريق موسيقاتي عبر النموذج أو وسائل التواصل الاجتماعي." },
      { property: "og:title", content: "تواصل معنا — موسيقاتي" },
      { property: "og:description", content: "نحن هنا للإجابة على استفساراتك." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    (e.target as HTMLFormElement).reset();
  };
  return (
    <PageShell>
      <section className="border-b border-border py-14" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-7xl px-4 text-center md:px-8">
          <h1 className="text-4xl font-black md:text-5xl">تواصل معنا</h1>
          <p className="mt-3 text-muted-foreground">نسعد بسماع رأيك ومساعدتك في اختيار الآلة المناسبة</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:px-8">
        <div>
          <h2 className="text-2xl font-black">معلومات الاتصال</h2>
          <div className="mt-6 space-y-5">
            {[
              { icon: Mail, label: "البريد", value: "info@mosiqati.com" },
              { icon: Phone, label: "الهاتف", value: "+962 79 000 0000" },
              { icon: MapPin, label: "العنوان", value: "عمان، المملكة الأردنية الهاشمية" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                  <p className="mt-1 font-bold">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
          <h3 className="mt-8 text-lg font-bold">تابعنا على</h3>
          <div className="mt-4 flex gap-3">
            {[Facebook, Instagram, MessageCircle].map((Icon, i) => (
              <a key={i} href="#" className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)]">
          <h2 className="text-2xl font-black">أرسل رسالة</h2>
          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-bold">الاسم</label>
              <input required type="text" className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition-colors focus:border-primary" placeholder="اسمك الكامل" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-bold">البريد الإلكتروني</label>
              <input required type="email" className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition-colors focus:border-primary" placeholder="you@example.com" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-bold">رسالتك</label>
              <textarea required rows={5} className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 outline-none transition-colors focus:border-primary" placeholder="كيف يمكننا مساعدتك؟" />
            </div>
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.02]">
              <Send className="h-4 w-4" /> إرسال الرسالة
            </button>
            {sent && (
              <div className="flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-3 text-sm font-bold text-primary">
                <CheckCircle2 className="h-5 w-5" /> تم استلام رسالتك! سنرد عليك قريباً.
              </div>
            )}
          </div>
        </form>
      </section>
    </PageShell>
  );
}