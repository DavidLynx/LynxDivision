"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { brand, siteCopy } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { editorialTransition, fadeUp, staggerContainer } from "@/lib/motion";

type HeroSectionProps = {
  locale: Locale;
};

export function HeroSection({ locale }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const focusItems = brand.pillars;

  return (
    <section
      className="mx-auto grid min-h-[78svh] max-w-7xl gap-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.12fr_0.88fr] lg:items-end"
      id="home"
    >
      <motion.div
        animate="visible"
        className="motion-ready-hero min-w-0"
        initial={reduceMotion ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.div
          className="mb-9 flex flex-col items-start gap-5 md:mb-10"
          transition={editorialTransition}
          variants={fadeUp}
        >
          <Image
            alt="Lynx Division"
            className="h-auto w-full max-w-[15rem] object-contain sm:max-w-[20rem] md:max-w-[22rem] lg:max-w-[23rem]"
            height={216}
            priority
            src={brand.logos.full}
            width={560}
          />
        </motion.div>
        <motion.p
          className="eyebrow-rule mb-6 font-mono text-xs uppercase text-accent"
          transition={editorialTransition}
          variants={fadeUp}
        >
          {siteCopy.eyebrow[locale]}
        </motion.p>
        <motion.h1
          className="max-w-4xl text-[2.35rem] font-semibold leading-[0.98] text-foreground sm:text-5xl md:text-[3.45rem] lg:text-[3.75rem]"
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
        <motion.p
          className="mt-5 font-mono text-xs uppercase text-muted-strong"
          transition={editorialTransition}
          variants={fadeUp}
        >
          {brand.tagline[locale]}
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row"
          transition={editorialTransition}
          variants={fadeUp}
        >
          <Button href={locale === "es" ? "/es/proyectos" : "/en/work"}>{siteCopy.hero.primaryCta[locale]}</Button>
          <Button href={locale === "es" ? "/es/contacto" : "/en/contact"} variant="secondary">
            {siteCopy.hero.secondaryCta[locale]}
          </Button>
        </motion.div>
      </motion.div>
      <motion.aside
        animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
        className="motion-ready-signal-panel border-l border-border pl-6 lg:pl-8"
        initial={reduceMotion ? false : { opacity: 0, x: 18 }}
        transition={{ ...editorialTransition, delay: 0.18 }}
      >
        <p className="font-mono text-xs uppercase text-accent">
          {brand.descriptor[locale]}
        </p>
        <div className="mt-8 grid gap-3 text-sm text-muted-strong sm:grid-cols-3 lg:grid-cols-1">
          {focusItems.map((item, index) => (
            <motion.span
              className="min-h-20 border-b border-border py-4 transition hover:text-foreground"
              key={item}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <span className="block font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-3 block text-xl font-semibold">{item}</span>
            </motion.span>
          ))}
        </div>
        <p className="mt-6 border-t border-border pt-5 text-sm leading-6 text-muted">
          {locale === "es"
            ? "La forma cambia según la necesidad: página web, tienda, portal, herramienta o MVP."
            : "The shape changes with the need: website, store, portal, tool or MVP."}
        </p>
      </motion.aside>
    </section>
  );
}
