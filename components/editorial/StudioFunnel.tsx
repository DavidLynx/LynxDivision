import { Guide } from "./Guide";
import Link from "next/link";
import { AccessibleDesign } from "./AccessibleDesign";
import type { ReactNode } from "react";
import type { Locale } from "@/data/locales";
import { pricingNotice, serviceCategories, services } from "@/data/services";
import { author } from "@/data/portfolio";
import { processSteps } from "@/data/site";

const startingPlans = ["lynx-launch", "custom-landing-page", "business-website", "shopify-starter", "maintenance-support"];

export function StudioFunnel({ locale, children }: { locale: Locale; children: ReactNode }) {
  const es = locale === "es";
  const contact = es ? "/es/contacto" : "/en/contact";
  const servicePath = es ? "/es/servicios" : "/en/services";
  const pricePath = es ? "/es/precios" : "/en/pricing";
  const plans = startingPlans.flatMap((slug) => services.find((service) => service.slug === slug) ?? []);

  return (
    <>
      <section className="studio-service-band" id="services" aria-labelledby="studio-services-title">
        <div className="ed-width"><Guide locale={locale} /></div>
        <div className="ed-width studio-service-inner">
          <header className="studio-funnel-heading">
            <h2 id="studio-services-title">{es ? "Qué incluye cada servicio" : "What each service includes"}</h2>
            <p>{es ? "Un sitio para explicar tus servicios, una tienda para vender o un sistema para conectar la operación." : "A website to explain your services, a store to sell, or a system to connect your operations."}</p>
            <a href="#accessibility" className="edition-link">{es ? "Accesibilidad y manejo de datos" : "Accessibility and data handling"} ↓</a>
            <div className="ed-actions studio-section-actions">
              <Link className="ed-button" href={servicePath}>{es ? "Ver servicios y alcances" : "See services and scope"}</Link>
              <a className="ed-button" href="#logos">{es ? "Ver ejemplos" : "See examples"} ↓</a>
            </div>
          </header>
          <div className="studio-offers">
            {serviceCategories.map((service) => (
              <details key={service.slug} name={`services-${locale}`}>
                <summary><span>{service.title[locale]}</span><span className="studio-summary-icon" aria-hidden="true">+</span></summary>
                <div className="studio-offer-body">
                  <div><p>{service.description[locale]}</p><p>{service.details.usefulWhen[locale]}</p></div>
                  <div>
                    <ul>{service.details.includes[locale].map((entry) => <li key={entry}>{entry}</li>)}</ul>
                    <Link className="ed-button ed-primary" href={contact}>{service.cta[locale]}</Link>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      {children}
      <section className="studio-process" id="process" aria-labelledby="studio-process-title">
        <div className="ed-width studio-funnel-section">
          <header className="studio-funnel-heading">
            <h2 id="studio-process-title">{es ? "Del problema a la entrega." : "From the problem to delivery."}</h2>
            <p>{es ? "Antes de construir, definimos qué tiene que resolver la web y qué necesitaremos para publicarla y mantenerla." : "Before building, we agree on what the website needs to solve and what it will take to launch and maintain it."}</p>
          </header>
          <ol className="studio-process-list">{processSteps.map((step, index) => <li key={step.label.en}>
            <span className="studio-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <div><h3>{step.label[locale]}</h3><p>{step.description[locale]}</p></div>
          </li>)}
          <li><Link className="edition-link" href={contact}>{es ? "Empecemos por tu idea" : "Start with your idea"} ↗</Link></li></ol>
        </div>
      </section>
      <AccessibleDesign locale={locale} />
      <section className="ed-width studio-funnel-section studio-pricing-close" id="pricing" aria-labelledby="studio-prices-title">
        <header className="studio-funnel-heading">
          <h2 id="studio-prices-title">{es ? "Un punto de partida para invertir." : "A starting point for your investment."}</h2>
          <p>{pricingNotice[locale]}</p>
        </header>
        <div>
          <dl className="studio-prices">
            {plans.map((plan) => <div key={plan.slug}><dt>{plan.title[locale]}</dt><dd>{plan.pricing.cop}<span>{plan.pricing.usd}</span></dd></div>)}
          </dl>
          <div className="ed-actions studio-section-actions">
            <Link className="ed-button ed-primary" href={pricePath}>{es ? "Ver todos los planes" : "See all plans"}</Link>
            <Link className="ed-button" href={contact}>{es ? "Solicitar una propuesta" : "Request a proposal"}</Link>
          </div>
        </div>
      </section>
      <section className="ed-width studio-signoff" aria-labelledby="studio-about-title">
        <div>
          <h2 id="studio-about-title">{es ? "Quién está detrás de Lynx." : "Who’s behind Lynx."}</h2>
          <p>{es ? `Soy ${author}. Llevo más de tres años desarrollando para la web. Combino diseño, producto y marketing para que cada sitio tenga una función clara en el negocio.` : `I’m ${author}. I’ve spent more than three years developing for the web. I bring design, product and marketing together so each site has a clear role in the business.`}</p>
          <Link className="ed-button" href={es ? "/es/nosotros" : "/en/about"}>{es ? "Ver perfil y CV" : "View profile and CV"}</Link>
        </div>
        <div id="start-project">
          <h2>{es ? "Cuéntame qué quieres mejorar." : "Tell me what you want to improve."}</h2>
          <p>{es ? "Puede ser una web nueva, una tienda difícil de usar o un proceso que hoy depende de hojas de cálculo y chats." : "It might be a new website, a store that’s hard to use, or a process that currently depends on spreadsheets and chats."}</p>
          <Link className="ed-button ed-primary" href={contact}>{es ? "Hablemos de tu proyecto" : "Talk about your project"}</Link>
        </div>
      </section>
    </>
  );
}
