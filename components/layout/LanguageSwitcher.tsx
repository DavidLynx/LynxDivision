import Link from "next/link";
import { localeNames, type Locale } from "@/data/locales";
import { getOppositeLocale } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const nextLocale = getOppositeLocale(locale);

  return (
    <Link
      className="inline-flex min-h-10 items-center rounded-full border border-border px-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-strong transition hover:border-accent hover:text-accent"
      href={`/${nextLocale}`}
      hrefLang={nextLocale}
      aria-label={`Switch language to ${localeNames[nextLocale]}`}
    >
      {nextLocale}
    </Link>
  );
}
