"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { siteCopy } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  editorialTransition,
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
        <motion.div
          className="grid gap-4 md:grid-cols-3"
          initial={reduceMotion ? "visible" : "hidden"}
          variants={staggerContainer}
          viewport={viewportOnce}
          whileInView="visible"
        >
          {principles.map((principle, index) => (
            <motion.div
              className="rounded-[1.25rem] border border-border bg-background/50 p-5 text-sm leading-6 text-muted-strong transition hover:border-accent hover:bg-surface md:p-6"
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
