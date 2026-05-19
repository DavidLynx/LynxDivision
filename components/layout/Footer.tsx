import { navigationItems } from "@/data/navigation";
import { siteCopy } from "@/data/site";
import type { Locale } from "@/data/locales";

type FooterProps = {
  locale: Locale;
};

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.1fr_0.9fr] md:px-8">
        <div>
          <p className="text-lg font-semibold">{siteCopy.brand}</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
            {siteCopy.footer[locale]}
          </p>
        </div>
        <nav
          aria-label={locale === "es" ? "Navegacion de pie" : "Footer navigation"}
          className="grid grid-cols-2 gap-3 text-sm text-muted sm:grid-cols-3"
        >
          {navigationItems.map((item) => (
            <a
              className="transition hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label[locale]}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
