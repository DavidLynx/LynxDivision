"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { brand, siteCopy } from "@/data/site";
import { Button } from "@/components/ui/Button";

type HeroSectionProps = { locale: Locale };

export function HeroSection({ locale }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="mx-auto grid min-h-[82svh] max-w-7xl gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center" id="home">
      <div className="motion-ready-hero min-w-0">
        <div className="mb-8 flex items-center gap-4">
          <Image alt="Lynx Division" className="h-auto w-full max-w-[9.5rem] object-contain" height={80} src={brand.logos.wordmark} width={210} />
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </div>
        <p className="eyebrow-rule mb-6 font-mono text-xs uppercase text-accent">{siteCopy.eyebrow[locale]}</p>
        <h1 className="max-w-4xl text-[2.5rem] font-semibold leading-[0.96] text-foreground sm:text-5xl md:text-[3.6rem] lg:text-[4rem]">{siteCopy.hero.title[locale]}</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted md:text-xl">{siteCopy.hero.description[locale]}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href={locale === "es" ? "/es/proyectos" : "/en/work"}>{siteCopy.hero.primaryCta[locale]}</Button>
          <Button href={locale === "es" ? "/es/contacto" : "/en/contact"} variant="secondary">{siteCopy.hero.secondaryCta[locale]}</Button>
        </div>
      </div>

      <aside className="relative min-w-0">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(40,95,222,0.18),transparent_62%)] blur-2xl md:-inset-8" />
        <div className="overflow-hidden rounded-[1.25rem] border border-border bg-[#08111f] shadow-[0_32px_90px_rgba(16,24,32,0.2)]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#b7ff1f]">{locale === "es" ? "De la web a la operación" : "From website to operations"}</p>
            <span className="rounded-full border border-white/15 px-2.5 py-1 text-[0.6rem] text-white/65">Lynx Business OS</span>
          </div>
          <div className="relative h-[21rem] bg-[radial-gradient(circle_at_50%_42%,rgba(183,255,31,0.08),transparent_68%)] p-3 sm:h-[24rem] sm:p-4">
            <Image
              alt={locale === "es" ? "Dashboard operativo de Lynx Business OS con navegación, CRM, agenda, formularios, ventas, pagos e inventario." : "Lynx Business OS operations dashboard with navigation, CRM, schedules, forms, sales, payments and inventory."}
              className="rounded-[0.9rem] object-contain object-center"
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              src="/assets/projects/lynx-bussiness-os.png"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {brand.pillars.map((item, index) => (
            <motion.div className="rounded-xl border border-border bg-surface/85 p-3 shadow-[var(--shadow-soft)]" key={item.label.en} whileHover={reduceMotion ? undefined : { y: -3 }}>
              <span className="font-mono text-[0.62rem] text-accent">0{index + 1}</span>
              <p className="mt-3 text-sm font-semibold text-foreground">{item.label[locale]}</p>
              <p className="mt-1 hidden text-xs leading-5 text-muted sm:block">{item.description[locale]}</p>
            </motion.div>
          ))}
        </div>
      </aside>
    </section>
  );
}
