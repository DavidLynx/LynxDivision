"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Locale } from "@/data/locales";
import { maintenancePlans } from "@/data/content";
import { pricingNotice, serviceCategories } from "@/data/services";
import { siteCopy } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";

type PricingSectionProps = {
  locale: Locale;
};

type PricingMarket = "cop" | "usd";

const pricingMarketKey = "lynx-pricing-market";
const pricingMarketEvent = "lynx-pricing-market-change";

export function PricingSection({ locale }: PricingSectionProps) {
  const highlightedServices = serviceCategories;
  const defaultMarket: PricingMarket = locale === "es" ? "cop" : "usd";
  const subscribe = useCallback((onStoreChange: () => void) => {
    window.addEventListener("storage", onStoreChange);
    window.addEventListener(pricingMarketEvent, onStoreChange);

    return () => {
      window.removeEventListener("storage", onStoreChange);
      window.removeEventListener(pricingMarketEvent, onStoreChange);
    };
  }, []);
  const getSnapshot = useCallback((): PricingMarket => {
    const storedMarket = window.localStorage.getItem(pricingMarketKey);
    return storedMarket === "cop" || storedMarket === "usd"
      ? storedMarket
      : defaultMarket;
  }, [defaultMarket]);
  const getServerSnapshot = useCallback(() => defaultMarket, [defaultMarket]);
  const market = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function selectMarket(nextMarket: PricingMarket) {
    window.localStorage.setItem(pricingMarketKey, nextMarket);
    window.dispatchEvent(new Event(pricingMarketEvent));
  }

  return (
    <section className="border-t border-border px-5 py-24 md:px-8" id="pricing">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.pricing.description[locale]}
          eyebrow={siteCopy.sections.pricing.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.pricing.title[locale]}
        />

        <div
          aria-label={locale === "es" ? "Mercado de precios" : "Pricing market"}
          className="mb-5 inline-flex rounded-lg border border-border bg-surface p-1"
          role="group"
        >
          {([
            ["cop", "Colombia"],
            ["usd", "International"],
          ] as const).map(([value, label]) => (
            <button
              aria-pressed={market === value}
              className={`min-h-11 rounded-md px-4 text-sm font-semibold transition-colors ${
                market === value
                  ? "bg-accent text-white"
                  : "text-muted-strong hover:bg-background hover:text-foreground"
              }`}
              key={value}
              onClick={() => selectMarket(value)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>

        <p className="mb-8 max-w-3xl rounded-lg border border-border bg-accent-soft p-4 text-sm leading-6 text-muted-strong">
          {pricingNotice[locale]}
        </p>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {highlightedServices.map((service) => (
            <article
              className="rounded-[0.85rem] border border-border bg-surface/88 p-5 shadow-[var(--shadow-soft)]"
              key={service.slug}
            >
              <p className="font-mono text-[0.65rem] uppercase text-accent">
                {service.category[locale]}
              </p>
              <h3 className="mt-4 text-xl font-semibold">{service.title[locale]}</h3>
              <dl className="mt-5 text-sm">
                <div className="rounded-lg border border-border bg-background/60 p-4">
                  <dt className="font-mono text-[0.62rem] uppercase text-muted">
                    {market === "cop" ? "Colombia" : "International"}
                  </dt>
                  <dd className="mt-2 font-semibold text-foreground">
                    {service.pricing[market]}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-6 text-muted">
                {service.idealClient[locale]}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.68rem] uppercase text-accent">
                {locale === "es" ? "Mantenimiento" : "Maintenance"}
              </p>
              <h3 className="mt-2 text-2xl font-semibold">
                {locale === "es"
                  ? "Planes mensuales con límites claros"
                  : "Monthly plans with clear boundaries"}
              </h3>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {maintenancePlans.map((plan) => (
              <article
                className="rounded-[0.85rem] border border-border bg-surface/75 p-5"
                key={plan.slug}
              >
                <h4 className="font-semibold">{plan.name}</h4>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {plan.description[locale]}
                </p>
                <p className="mt-4 text-sm font-semibold text-foreground">
                  {plan.price[market]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
