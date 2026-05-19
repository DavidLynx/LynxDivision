"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { processSteps, siteCopy } from "@/data/site";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  editorialTransition,
  fadeUp,
  quickTransition,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

type ProcessSectionProps = {
  locale: Locale;
};

export function ProcessSection({ locale }: ProcessSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-t border-border px-5 py-24 md:px-8" id="process">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          description={siteCopy.sections.process.description[locale]}
          eyebrow={siteCopy.sections.process.eyebrow[locale]}
          locale={locale}
          title={siteCopy.sections.process.title[locale]}
        />
        <motion.div
          className="grid gap-3 md:grid-cols-2 xl:grid-cols-6"
          initial={reduceMotion ? "visible" : "hidden"}
          variants={staggerContainer}
          viewport={viewportOnce}
          whileInView="visible"
        >
          {processSteps.map((step, index) => (
            <motion.article
              className="group rounded-[1.25rem] border border-border bg-surface/50 p-5 transition hover:-translate-y-1 hover:border-accent hover:bg-surface"
              key={step.label.en}
              transition={quickTransition}
              variants={fadeUp}
              whileHover={reduceMotion ? undefined : { y: -5 }}
            >
              <span className="font-mono text-xs text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-semibold">
                {step.label[locale]}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {step.description[locale]}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
