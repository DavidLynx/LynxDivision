import type { Locale } from "@/data/locales";

type PageIntroProps = {
  eyebrow: string;
  locale: Locale;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, locale, title, description }: PageIntroProps) {
  return (
    <header className="border-b border-border px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow-rule font-mono text-xs uppercase text-accent">{eyebrow}</p>
        <h1 className="mt-7 max-w-5xl text-4xl font-semibold leading-[1] text-foreground md:text-6xl" lang={locale}>
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">{description}</p>
      </div>
    </header>
  );
}
