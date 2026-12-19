"use client";

import { useCallback, useSyncExternalStore, useState, Suspense } from "react";
import type { Locale } from "@/data/locales";
import { maintenancePlans } from "@/data/content";
import { pricingNotice, serviceCategories } from "@/data/services";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { projectPath } from "@/lib/routes";
import { getPortfolioProject } from "@/data/portfolio";

type PricingSectionProps = {
  locale: Locale;
};

type PricingMarket = "cop" | "usd";

const pricingMarketKey = "lynx-pricing-market";
const pricingMarketEvent = "lynx-pricing-market-change";

export function PricingSection({ locale }: PricingSectionProps) {
  return <Suspense fallback={<h1>{locale==="es"?"Precios":"Pricing"}</h1>}><PriceExplorer locale={locale} /></Suspense>;
}

function PriceExplorer({locale}: PricingSectionProps) {
  const es = locale==="es";
  const query = useSearchParams();
  const [picked, pick] = useState<string>();
  const index = Math.max(0,serviceCategories.findIndex(s=>s.slug===(picked ?? query.get("plan"))));
  const service = serviceCategories[index];
  const labels = es ? ["Sitio web","Tienda en línea","Sistema interno","Aplicación web","Producto digital","Juego interactivo"] : ["Website","Online store","Business system","Web app","Digital product","Interactive game"];
  const example = getPortfolioProject(["nido-canino","tasarasas","business-os","pliego","lynx-beats","skyway-rush"][index]);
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
    <section className="quote ed-width" id="pricing">
      <div>
        <h1>{es?"¿Cuánto cuesta tu proyecto?":"What will your project cost?"}</h1>
        <p>{es?"Elige el tipo de proyecto y el mercado para ver precios de referencia. Confirmamos el presupuesto antes de empezar.":"Choose your project and market for an indicative price. We confirm the quote before work begins."}</p>
        <div
          aria-label={locale === "es" ? "Mercado de precios" : "Pricing market"}
          className="mb-5 inline-flex rounded-lg border border-border bg-surface p-1"
          role="group"
        >
          {([
            ["cop", "Colombia"],
            ["usd", es?"Internacional":"International"],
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

        <div className="quote-panel">
          <div className="quote-options">{serviceCategories.map((s,i)=><button key={s.slug} aria-pressed={index===i} onClick={()=>pick(s.slug)}>{labels[i]}</button>)}</div>
          <div className="quote-detail" aria-live="polite">
            <h2>{labels[index]}</h2>
            <strong>{service.pricing[market].replace(/^From |^Desde /,es?"Desde ":"From ").replace("Phased custom scope",es?"Por alcance y fases":"Phased custom scope").replace("Custom proposal",es?"Por propuesta":"Custom proposal").replace("Por propuesta",es?"Por propuesta":"Custom proposal").replace("Por alcance y fases",es?"Por alcance y fases":"Phased custom scope")}</strong>
            <p>{service.idealClient[locale]}</p>
            <ul>{service.details.includes[locale].map(line=><li key={line}>{line}</li>)}</ul>
            <Link className="ed-button ed-primary" href={(es?"/es/contacto":"/en/contact")+"?plan="+service.slug}>{es?"Pedir una propuesta":"Request a proposal"} ↗</Link>
          </div>
          {example?.coverImage && <Link className="quote-example" href={projectPath(locale,example.slug)}>
            <Image key={example.slug} src={example.slug==="skyway-rush"?"/assets/edition/skyway-rush-endless.webp":example.coverImage} width={900} height={620} unoptimized alt="" />
            {es?"Ver ejemplo: ":"View example: "}{example.title} ↗
          </Link>}
        </div>
        <p>{pricingNotice[locale]}</p>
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
