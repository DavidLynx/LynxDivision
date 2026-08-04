"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { brand, siteCopy } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import {
  fadeUp,
  quickTransition,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

type AboutSectionProps = {
  locale: Locale;
};

export function AboutSection({ locale }: AboutSectionProps) {
  const reduceMotion = useReducedMotion();
  const principles = [
    {
      es: "Estrategia antes de estetica: cada interfaz debe responder a una necesidad real de marca, usuario y negocio.",
      en: "Strategy before aesthetics: every interface should answer a real brand, user, and business need.",
    },
    {
      es: "Personalidad con control: identidad, motion y UI deben elevar la experiencia sin volverla confusa.",
      en: "Personality with control: identity, motion, and UI should elevate the experience without making it confusing.",
    },
    {
      es: "IA como infraestructura creativa: apoyo para explorar, prototipar y revisar, siempre bajo direccion humana.",
      en: "AI as creative infrastructure: support for exploration, prototyping, and review, always under human direction.",
    },
  ];

  return (
    <section className="border-t border-border px-5 py-24 md:px-8" id="about">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.about.description[locale]}
          eyebrow={siteCopy.sections.about.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.about.title[locale]}
        />
        <div className="mb-10 grid gap-8 border-y border-border py-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Image
            alt="Lynx Division"
            className="h-auto w-full max-w-sm object-contain"
            height={154}
            src={brand.logos.full}
            width={400}
          />
          <div>
          <p className="font-mono text-xs uppercase text-accent">
            {locale === "es" ? "Dirección y equipo" : "Leadership and team"}
          </p>
          <h3 className="mt-4 max-w-3xl text-2xl font-semibold leading-tight text-foreground md:text-4xl">
            {locale === "es"
              ? "Juan David Suárez dirige Lynx Division."
              : "Juan David Suárez leads Lynx Division."}
          </h3>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
            {locale === "es" ? "Lynx es un estudio independiente que conecta estrategia, dirección visual y desarrollo para construir soluciones digitales con criterio. El trabajo se apoya en un equipo pequeño de colaboradores entre programadores, perfiles con experiencia en operación, administración empresarial y recursos humanos, y artistas." : "Lynx is an independent studio connecting strategy, visual direction and development to build considered digital solutions. The work is supported by a small team of collaborators spanning programming, business operations, administration and human resources, and the arts."}
          </p>
          <div className="mt-6"><Button href={locale === "es" ? "/es/identidad" : "/en/identity"} variant="secondary">{locale === "es" ? "Conocer la identidad" : "Discover the identity"}</Button></div>
          </div>
        </div>
        <motion.div
          className="grid gap-4 md:grid-cols-3"
          initial={reduceMotion ? "visible" : "hidden"}
          variants={staggerContainer}
          viewport={viewportOnce}
          whileInView="visible"
        >
          {principles.map((principle, index) => (
            <motion.div
              className="rounded-[0.85rem] border border-border bg-surface/80 p-5 text-sm leading-6 text-muted-strong transition hover:border-accent hover:bg-surface md:p-6"
              key={principle.en}
              transition={quickTransition}
              variants={fadeUp}
              whileHover={reduceMotion ? undefined : { y: -4 }}
            >
              <span className="font-mono text-xs text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-6">{principle[locale]}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
