"use client";

import { serviceExamples } from "@/data/stories";
import { getPortfolioProject } from "@/data/portfolio";
import { projectPath } from "@/lib/routes";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { serviceCategories, serviceModules, type Service } from "@/data/services";
import { siteCopy } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  editorialTransition,
  fadeUp,
  quickTransition,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

type ServicesSectionProps = {
  locale: Locale;
};

export function ServicesSection({ locale }: ServicesSectionProps) {
  const reduceMotion = useReducedMotion();
  const [selectedServiceId, setSelectedServiceId] = useState(
    serviceCategories[0]?.slug ?? "",
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const detailRef = useRef<HTMLElement>(null);
  const selectedService =
    serviceCategories.find((service) => service.slug === selectedServiceId) ?? serviceCategories[0];

  useEffect(() => {
    if (!hasInteracted || !detailRef.current) {
      return;
    }

    detailRef.current.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
    });
  }, [hasInteracted, reduceMotion, selectedServiceId]);

  const example = getPortfolioProject(serviceExamples[selectedService.slug]);
  return (
    <section className="section-soft border-t border-border px-5 py-24 md:px-8" id="services">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.services.description[locale]}
          eyebrow={siteCopy.sections.services.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.services.title[locale]}
        />
        <motion.div
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          initial={reduceMotion ? "visible" : "hidden"}
          transition={editorialTransition}
          variants={staggerContainer}
          viewport={viewportOnce}
          whileInView="visible"
        >
          {serviceCategories.map((service) => (
            <ServiceCard
              isSelected={selectedServiceId === service.slug}
              key={service.slug}
              locale={locale}
              onSelect={() => {
                setSelectedServiceId(service.slug);
                setHasInteracted(true);
              }}
              reduceMotion={reduceMotion}
              service={service}
            />
          ))}
        </motion.div>

        {selectedService ? (
          <motion.aside
            aria-live="polite"
            className="relative mt-8 rounded-[1rem] border border-accent/50 bg-surface/95 p-5 shadow-[var(--shadow-strong)] md:p-7"
            id="selected-service-detail"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            key={selectedService.slug}
            ref={detailRef}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={editorialTransition}
          >
            <div
              aria-hidden="true"
              className="absolute -top-8 left-8 h-8 w-px bg-gradient-to-b from-accent to-transparent"
            />
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <span className="font-mono text-xs uppercase text-accent">
                {locale === "es" ? "Servicio seleccionado" : "Selected service"}
              </span>
              <span className="rounded-full border border-accent/60 px-3 py-1 text-xs text-muted-strong">
                {selectedService.title[locale]}
              </span>
            </div>
            <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
              <div>
                <p className="font-mono text-xs uppercase text-accent">
                  {selectedService.category[locale]}
                </p>
                <h3 className="mt-4 text-2xl font-semibold leading-tight">
                  {selectedService.title[locale]}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted">
                  {selectedService.details.what[locale]}
                </p>
                {example?.coverImage && <Link className="service-sample" href={projectPath(locale,example.slug)}>
                  <Image src={example.coverImage} width={600} height={375} alt="" unoptimized />
                  <b>{locale==="es"?"Ver ejemplo: ":"See example: "}{example.title} ↗</b>
                  <span>{example.description[locale]}</span>
                </Link>}
                <div className="mt-4 grid gap-2 text-sm">
                  <span className="rounded-xl border border-border bg-background/60 p-3 text-muted-strong">
                    Colombia: {selectedService.pricing.cop}
                  </span>
                  <span className="rounded-xl border border-border bg-background/60 p-3 text-muted-strong">
                    International: {selectedService.pricing.usd}
                  </span>
                </div>
                <p className="mt-4 rounded-xl border border-border bg-background/60 p-4 text-sm leading-6 text-muted-strong">
                  {selectedService.details.usefulWhen[locale]}
                </p>
                {selectedService.relatedProjects ? (
                  <div className="mt-4 rounded-xl border border-border bg-background/60 p-4">
                    <p className="font-mono text-[0.65rem] uppercase text-accent">
                      {locale === "es" ? "Casos relacionados" : "Related cases"}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-strong">
                      {selectedService.relatedProjects[locale].join(" · ")}
                    </p>
                    <a className="mt-3 inline-flex text-sm font-semibold text-foreground underline decoration-accent underline-offset-4 transition hover:text-accent" href={locale === "es" ? "/es/proyectos" : "/en/work"}>
                      {locale === "es" ? "Explorar proyectos" : "Explore projects"}
                    </a>
                  </div>
                ) : null}
              </div>

              <div className="grid gap-4">
                <dl className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-border bg-background/60 p-4">
                    <dt className="font-mono text-[0.65rem] uppercase text-accent">
                      {locale === "es" ? "Para quien" : "Who it is for"}
                    </dt>
                    <dd className="mt-2 text-sm leading-6 text-muted-strong">
                      {selectedService.details.forWhom[locale]}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-4">
                    <dt className="font-mono text-[0.65rem] uppercase text-accent">
                      {locale === "es" ? "Problema que resuelve" : "Problem solved"}
                    </dt>
                    <dd className="mt-2 text-sm leading-6 text-muted-strong">
                      {selectedService.problemSolved[locale]}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-4">
                    <dt className="font-mono text-[0.65rem] uppercase text-accent">
                      {locale === "es" ? "Tiempo estimado" : "Estimated timeline"}
                    </dt>
                    <dd className="mt-2 text-sm leading-6 text-muted-strong">
                      {selectedService.timeline[locale]}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-4">
                    <dt className="font-mono text-[0.65rem] uppercase text-accent">
                      {locale === "es" ? "Revisiones" : "Revisions"}
                    </dt>
                    <dd className="mt-2 text-sm leading-6 text-muted-strong">
                      {selectedService.revisions[locale]}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-border bg-background/60 p-4">
                    <dt className="font-mono text-[0.65rem] uppercase text-accent">
                      {locale === "es" ? "CTA recomendado" : "Recommended CTA"}
                    </dt>
                    <dd className="mt-2 text-sm leading-6 text-muted-strong">
                      {selectedService.cta[locale]}
                    </dd>
                  </div>
                </dl>

                <div className="grid gap-4 md:grid-cols-2">
                  <ServiceList
                    items={selectedService.details.includes[locale]}
                    title={locale === "es" ? "Incluye" : "Includes"}
                  />
                  <ServiceList
                    items={selectedService.details.excludes[locale]}
                    title={locale === "es" ? "No incluye" : "Does not include"}
                  />
                  <ServiceList
                    items={selectedService.details.deliverables[locale]}
                    title={locale === "es" ? "Entregables" : "Deliverables"}
                  />
                  <ServiceList
                    items={selectedService.details.optional[locale]}
                    title={locale === "es" ? "Opcionales" : "Optional"}
                  />
                </div>

                <a
                  aria-label={
                    locale === "es"
                      ? `Hablar por WhatsApp sobre ${selectedService.title[locale]}`
                      : `Contact on WhatsApp about ${selectedService.title[locale]}`
                  }
                  className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full border border-[#57d99b]/70 bg-background/80 px-5 text-sm font-semibold text-foreground shadow-[0_0_28px_rgba(87,217,155,0.08)] transition hover:border-accent hover:bg-surface hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  href={getServiceWhatsappHref(selectedService, locale)}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-[#57d99b]"
                  />
                  {locale === "es" ? "Hablar por WhatsApp" : "Contact on WhatsApp"}
                </a>
              </div>
            </div>
          </motion.aside>
        ) : null}
        <div className="mt-12 border-t border-border pt-8">
          <p className="font-mono text-xs uppercase text-accent">{locale === "es" ? "Módulos adicionales" : "Optional modules"}</p>
          <h3 className="mt-4 max-w-3xl text-2xl font-semibold">{locale === "es" ? "La solucion base crece con las funciones que el proyecto necesita." : "The base solution grows with the features the project needs."}</h3>
          <div className="mt-6 flex flex-wrap gap-2">
            {serviceModules[locale].map((module) => <span className="rounded-full border border-border bg-surface px-3 py-2 text-sm text-muted-strong" key={module}>{module}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

type ServiceCardProps = {
  isSelected: boolean;
  locale: Locale;
  onSelect: () => void;
  reduceMotion: boolean | null;
  service: Service;
};

function ServiceCard({
  isSelected,
  locale,
  onSelect,
  reduceMotion,
  service,
}: ServiceCardProps) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-[0.85rem] border border-border bg-surface/82 p-5 shadow-[var(--shadow-soft)] transition duration-300 hover:border-accent hover:bg-surface data-[open=true]:border-accent data-[open=true]:bg-surface md:p-6"
      data-open={isSelected}
      transition={quickTransition}
      variants={fadeUp}
      whileHover={reduceMotion ? undefined : { y: -5, scale: 1.01 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
    >
      <motion.div
        animate={reduceMotion ? undefined : { rotate: isSelected ? 45 : 0 }}
        className="absolute right-5 top-5 font-mono text-4xl text-accent/12 transition group-hover:text-accent/25"
        transition={quickTransition}
      >
        +
      </motion.div>
      {isSelected ? (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-5 bottom-0 h-px bg-accent"
          layoutId="selected-service-underline"
          transition={quickTransition}
        />
      ) : null}
      <button
        aria-controls="selected-service-detail"
        aria-pressed={isSelected}
        className="w-full rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        onClick={onSelect}
        type="button"
      >
        <p className="font-mono text-xs uppercase text-accent">
          {service.category[locale]}
        </p>
        <h3 className="mt-5 max-w-[88%] text-xl font-semibold leading-tight">
          {service.title[locale]}
        </h3>
        <p className="mt-3 font-mono text-[0.68rem] uppercase text-muted-strong">
          {service.pricing.cop} / {service.pricing.usd}
        </p>
        <p className="mt-4 text-sm leading-6 text-muted">
          {service.description[locale]}
        </p>
        <span className="mt-5 inline-flex text-sm font-semibold text-muted-strong underline-offset-4 group-hover:text-accent group-hover:underline">
          {isSelected
            ? locale === "es"
              ? "Seleccionado - ver abajo"
              : "Selected - see below"
            : locale === "es"
              ? "Ver detalles"
              : "View details"}
        </span>
      </button>
    </motion.article>
  );
}

type ServiceListProps = {
  items: string[];
  title: string;
};

function ServiceList({ items, title }: ServiceListProps) {
  return (
    <div className="rounded-xl border border-border bg-background/60 p-4">
      <p className="font-mono text-[0.65rem] uppercase text-muted">
        {title}
      </p>
      <ul className="mt-3 grid gap-2 text-sm text-muted-strong">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function getServiceWhatsappHref(service: Service, locale: Locale) {
  const serviceName = service.title[locale];
  const message =
    locale === "es"
      ? `Hola, quiero hablar sobre el servicio de ${serviceName} para mi marca/proyecto.`
      : `Hi, I would like to ask about the ${serviceName} service for my brand/project.`;

  return `https://wa.me/573054087778?text=${encodeURIComponent(message)}`;
}
