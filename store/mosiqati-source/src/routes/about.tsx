import { createFileRoute } from "@tanstack/react-router";
import { Users, Heart, Award, Target } from "lucide-react";
import { PageShell } from "@/components/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن — موسيقاتي" },
      { name: "description", content: "تعرّف على موسيقاتي: متجر يجمع شغف الموسيقى بخبرة الفريق وأجود الآلات." },
      { property: "og:title", content: "من نحن — موسيقاتي" },
      { property: "og:description", content: "قصتنا وفريقنا." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <section className="border-b border-border py-16" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <h1 className="text-4xl font-black md:text-5xl">من نحن</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            موسيقاتي ليست مجرد متجر — نحن مجتمع من العازفين والمحترفين والهواة، نؤمن أن الموسيقى لغة الروح، ونعمل على توفير أفضل الآلات لكل من يريد التعبير بها.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          {[
            { icon: Heart, title: "شغف", desc: "نحب ما نقدمه ونعيش الموسيقى يومياً" },
            { icon: Award, title: "جودة", desc: "نختار الآلات بعناية من علامات موثوقة" },
            { icon: Users, title: "مجتمع", desc: "نبني علاقة طويلة مع كل عميل" },
            { icon: Target, title: "خبرة", desc: "فريقنا من موسيقيين محترفين" },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-card p-7 text-center">
              <v.icon className="mx-auto h-10 w-10 text-primary" />
              <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-16 md:px-8">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-14">
          <h2 className="text-3xl font-black">قصتنا</h2>
          <p className="mt-5 leading-loose text-muted-foreground">
            بدأت موسيقاتي بفكرة بسيطة: أن نجعل الآلات الموسيقية المميزة في متناول الجميع. منذ تأسيسنا، نسعى لتقديم تجربة تسوق سهلة وممتعة، مع دعم متخصص يساعدك على اختيار الآلة المناسبة، سواء كنت مبتدئاً أو محترفاً.
          </p>
          <p className="mt-4 leading-loose text-muted-foreground">
            اليوم، نخدم آلاف العملاء في المنطقة، ونفخر بأن نكون شريكاً في رحلتهم الموسيقية — من أول وتر يضربونه إلى أول مسرح يصعدون عليه.
          </p>
        </div>
      </section>
    </PageShell>
  );
}