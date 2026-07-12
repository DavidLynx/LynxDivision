import type { Locale } from "@/data/locales";
import { faqs, technologies } from "@/data/content";
import { siteCopy } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

type TechnologySectionProps = {
  locale: Locale;
};

export function TechnologySection({ locale }: TechnologySectionProps) {
  return (
    <section className="section-soft border-t border-border px-5 py-24 md:px-8" id="technology">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.technology.description[locale]}
          eyebrow={siteCopy.sections.technology.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.technology.title[locale]}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {technologies.map((technology) => (
            <article
              className="rounded-[0.85rem] border border-border bg-surface/80 p-5"
              key={technology.name}
            >
              <h3 className="text-xl font-semibold">{technology.name}</h3>
              <p className="mt-4 text-sm leading-6 text-muted">
                {technology.description[locale]}
              </p>
              <p className="mt-4 rounded-xl border border-border bg-background/60 p-4 text-sm leading-6 text-muted-strong">
                {technology.useWhen[locale]}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details
                className="rounded-[0.85rem] border border-border bg-surface/80 p-5"
                key={faq.question.en}
              >
                <summary className="cursor-pointer text-base font-semibold text-foreground">
                  {faq.question[locale]}
                </summary>
                <p className="mt-4 text-sm leading-6 text-muted">
                  {faq.answer[locale]}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
