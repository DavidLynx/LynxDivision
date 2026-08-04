import Link from "next/link";
import Image from "next/image";
import { navigationItems } from "@/data/navigation";
import { brand, siteCopy } from "@/data/site";
import type { Locale } from "@/data/locales";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";

type HeaderProps = {
  locale: Locale;
};

export function Header({ locale }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link
          className="group flex items-center gap-3"
          href={`/${locale}`}
          aria-label="Lynx Division home"
        >
          <span className="grid size-12 place-items-center rounded-full border border-border bg-surface p-2 transition group-hover:border-accent md:size-14">
            <Image
              alt=""
              className="max-h-[90%] max-w-[90%] -translate-y-0.5 object-contain"
              height={44}
              src={brand.logos.icon}
              width={44}
            />
          </span>
          <span className="flex items-center">
            <Image
              alt={siteCopy.brand}
              className="h-auto w-[clamp(8.75rem,11vw,11.875rem)] object-contain"
              height={74}
              src={brand.logos.wordmark}
              width={192}
            />
          </span>
        </Link>

        <nav
          aria-label={locale === "es" ? "Navegacion principal" : "Main navigation"}
          className="order-last flex w-full min-w-0 flex-wrap gap-2 border-t border-border pt-3 lg:order-none lg:w-auto lg:flex-nowrap lg:border-t-0 lg:pt-0 lg:text-nowrap"
        >
          {navigationItems.map((item) => (
            <Link
              className="inline-flex min-h-10 items-center rounded-full px-2 text-sm text-muted transition hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              href={item.href[locale]}
              key={item.key}
            >
              {item.label[locale]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <div className="hidden sm:block">
            <Button href={locale === "es" ? "/es/contacto" : "/en/contact"} variant="secondary">
              {locale === "es" ? "Contacto" : "Contact"}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
