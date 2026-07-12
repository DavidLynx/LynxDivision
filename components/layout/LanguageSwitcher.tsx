"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, type Locale } from "@/data/locales";
import { getOppositeLocale } from "@/lib/i18n";
import { getLocalizedRoute } from "@/lib/routes";

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const nextLocale = getOppositeLocale(locale);
  const pathname = usePathname();

  return (
    <Link
      className="inline-flex min-h-10 items-center rounded-full border border-border px-3 text-xs font-semibold uppercase text-muted-strong transition hover:border-accent hover:text-accent"
      href={getLocalizedRoute(pathname, nextLocale)}
      hrefLang={nextLocale}
      onClick={() => {
        window.localStorage.setItem("lynx-locale", nextLocale);
      }}
      aria-label={`Switch language to ${localeNames[nextLocale]}`}
    >
      {nextLocale}
    </Link>
  );
}
