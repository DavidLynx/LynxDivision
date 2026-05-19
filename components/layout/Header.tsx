import Link from "next/link";
import { navigationItems } from "@/data/navigation";
import { siteCopy } from "@/data/site";
import type { Locale } from "@/data/locales";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";

type HeaderProps = {
  locale: Locale;
};

export function Header({ locale }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/86 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link
          className="group flex items-center gap-3"
          href={`/${locale}`}
          aria-label="Lynx Visual Division home"
        >
          <span className="grid size-14 place-items-center rounded-full border border-border bg-surface p-2 transition group-hover:border-accent">
            <img
              alt=""
              className="max-h-[90%] max-w-[90%] -translate-y-0.5 object-contain brightness-0 invert"
              src="/assets/logos/Lynx/Lynx%20visua%20logo-icon.svg"
            />
          </span>
          <span className="hidden h-11 items-center sm:flex">
            <img
              alt={siteCopy.brand}
              className="h-8 w-auto max-w-[16rem] object-contain brightness-0 invert"
              src="/assets/logos/Lynx/Lynx%20visua%20logo-wordmark.svg"
            />
          </span>
        </Link>

        <nav
          aria-label={locale === "es" ? "Navegacion principal" : "Main navigation"}
          className="hidden items-center gap-6 lg:flex"
        >
          {navigationItems.map((item) => (
            <a
              className="text-sm text-muted transition hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label[locale]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <div className="hidden sm:block">
            <Button href="#contact" variant="secondary">
              {locale === "es" ? "Contacto" : "Contact"}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
