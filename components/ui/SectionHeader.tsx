"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { editorialTransition, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  locale: Locale;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  locale,
}: SectionHeaderProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="mb-12 grid gap-5 md:grid-cols-[0.72fr_1.28fr] md:items-end"
      initial={reduceMotion ? "visible" : "hidden"}
      transition={editorialTransition}
      variants={staggerContainer}
      viewport={viewportOnce}
      whileInView="visible"
    >
      <motion.p
        className="eyebrow-rule font-mono text-xs uppercase text-accent"
        transition={editorialTransition}
        variants={fadeUp}
      >
        {eyebrow}
      </motion.p>
      <div>
        <motion.h2
          className="max-w-4xl text-4xl font-semibold leading-[0.98] text-balance text-foreground md:text-6xl"
          lang={locale}
          transition={editorialTransition}
          variants={fadeUp}
        >
          {title}
        </motion.h2>
        <motion.p
          className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg md:leading-8"
          transition={editorialTransition}
          variants={fadeUp}
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  );
}
