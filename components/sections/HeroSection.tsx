"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { siteCopy } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { editorialTransition, fadeUp, staggerContainer } from "@/lib/motion";

type HeroSectionProps = {
  locale: Locale;
};

export function HeroSection({ locale }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const focusItems = [
    {
      es: "Identidad",
      en: "Identity",
    },
    {
      es: "Web / App",
      en: "Web / App",
    },
    {
      es: "Interaccion",
      en: "Interaction",
    },
    {
      es: "IA aplicada",
      en: "Applied AI",
    },
  ];

  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.28fr_0.72fr] lg:items-end">
      <motion.div
        animate="visible"
        className="motion-ready-hero"
        initial={reduceMotion ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.div
          className="mb-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center md:mb-16"
          transition={editorialTransition}
          variants={fadeUp}
        >
          <span className="grid size-28 place-items-center md:size-40">
            <img
              alt=""
              className="max-h-full max-w-full -translate-y-1 object-contain brightness-0 invert"
              src="/assets/logos/Lynx/Lynx%20visua%20logo-icon.svg"
            />
          </span>
          <img
            alt="Lynx Visual Division"
            className="h-auto w-full max-w-[18rem] object-contain brightness-0 invert sm:max-w-[24rem] md:max-w-[31rem]"
            src="/assets/logos/Lynx/Lynx%20visua%20logo-wordmark.svg"
          />
        </motion.div>
        <motion.p
          className="mb-6 font-mono text-xs uppercase tracking-[0.32em] text-accent"
          transition={editorialTransition}
          variants={fadeUp}
        >
          {siteCopy.eyebrow[locale]}
        </motion.p>
        <motion.h1
          className="max-w-5xl text-5xl font-semibold leading-[0.96] text-foreground md:text-7xl lg:text-[5.35rem]"
          transition={editorialTransition}
          variants={fadeUp}
        >
          {siteCopy.hero.title[locale]}
        </motion.h1>
        <motion.p
          className="mt-7 max-w-3xl text-lg leading-8 text-muted md:text-xl"
          transition={editorialTransition}
          variants={fadeUp}
        >
          {siteCopy.hero.description[locale]}
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row"
          transition={editorialTransition}
          variants={fadeUp}
        >
          <Button href="#work">{siteCopy.hero.primaryCta[locale]}</Button>
          <Button href="#contact" variant="secondary">
            {siteCopy.hero.secondaryCta[locale]}
          </Button>
        </motion.div>
      </motion.div>
      <motion.aside
        animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
        className="rounded-[1.5rem] border border-border bg-surface/70 p-6 shadow-2xl shadow-black/20 motion-ready-signal-panel"
        initial={reduceMotion ? false : { opacity: 0, x: 18 }}
        transition={{ ...editorialTransition, delay: 0.18 }}
      >
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
          {locale === "es" ? "Division visual" : "Visual division"}
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-muted-strong">
          {focusItems.map((item, index) => (
            <motion.span
              className="min-h-24 rounded-2xl border border-border bg-background/50 p-4 transition hover:border-accent hover:text-foreground"
              key={item.en}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className="block font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-5 block">{item[locale]}</span>
            </motion.span>
          ))}
        </div>
        <p className="mt-6 border-t border-border pt-5 text-sm leading-6 text-muted">
          {locale === "es"
            ? "La forma cambia segun la necesidad: landing, identidad, herramienta o experiencia."
            : "The shape changes with the need: landing, identity, tool, or experience."}
        </p>
      </motion.aside>
    </section>
  );
}
