import { Link, Outlet } from "@tanstack/react-router";
import { Facebook, Instagram, MessageCircle, Music2, ShoppingBag } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

const navItems = [
  { to: "/", label: "الرئيسية" },
  { to: "/shop", label: "المتجر" },
  { to: "/gifts", label: "الهدايا" },
  { to: "/offers", label: "العروض" },
  { to: "/about", label: "من نحن" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "bg-background/90 backdrop-blur shadow-[var(--shadow-card)]" : "bg-background"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-black text-primary">
          <Music2 className="h-7 w-7" />
          <span>موسيقاتي</span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
                activeProps={{ className: "rounded-full px-4 py-2 text-sm font-bold bg-accent text-primary" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-105"
        >
          <ShoppingBag className="h-4 w-4" />
          تسوق الآن
        </Link>
      </nav>
      <div className="border-t border-border md:hidden">
        <ul className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2">
          {navItems.map((item) => (
            <li key={item.to} className="shrink-0">
              <Link
                to={item.to}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-foreground/70 hover:text-primary"
                activeProps={{ className: "rounded-full px-3 py-1.5 text-xs font-bold bg-accent text-primary" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <div className="flex items-center gap-2 text-lg font-black text-primary">
            <Music2 className="h-6 w-6" />
            موسيقاتي
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            وجهتك الأولى لاكتشاف عالم الآلات الموسيقية بجودة عالية وأسعار مميزة.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {navItems.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="hover:text-primary">{i.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">الأقسام</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>عود وآلات وترية</li>
            <li>قيثارات</li>
            <li>بيانو ولوحات مفاتيح</li>
            <li>درمز وطبول</li>
            <li>معدات استوديو</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold">تابعنا</h4>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} موسيقاتي MOSIQATI — جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export function SiteLayout() {
  return (
    <PageShell>
      <Outlet />
    </PageShell>
  );
}