"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { statusLabels } from "@/data/locales";
import type { LogoSystem } from "@/data/logos";
import { editorialTransition, quickTransition } from "@/lib/motion";

type LogoSystemCardProps = {
  item: LogoSystem;
  locale: Locale;
};

export function LogoSystemCard({ item, locale }: LogoSystemCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const isLynxLogo = item.slug === "lynx-division";
  const isCommentraLogo = item.slug === "commentra";
  const isTazaraLogo = item.slug === "tasarasas";

  return (
    <motion.article
      className="group rounded-[0.85rem] border border-border bg-surface/80 p-5 transition duration-300 hover:border-[color:var(--logo-accent)] hover:bg-surface data-[open=true]:border-[color:var(--logo-accent)] data-[open=true]:bg-surface md:p-6"
      data-open={isOpen}
      style={{ "--logo-accent": item.accent } as CSSProperties}
      transition={quickTransition}
      whileHover={reduceMotion ? undefined : { y: -4 }}
    >
      <button
        aria-expanded={isOpen}
        className="w-full cursor-pointer list-none rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <motion.div
            className={
              isTazaraLogo
                ? "grid size-16 place-items-center overflow-hidden rounded-[1.35rem] border border-white/15 bg-[#050505] p-2 font-mono text-base font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition group-hover:border-[color:var(--logo-accent)]"
                : "grid size-16 place-items-center rounded-full border border-border bg-surface p-2 font-mono text-base font-semibold text-foreground transition group-hover:border-[color:var(--logo-accent)]"
            }
            animate={reduceMotion ? undefined : { rotate: isOpen ? -3 : 0 }}
            transition={quickTransition}
          >
            {item.markSrc ? (
              <Image
                alt=""
                className={
                  isLynxLogo
                    ? "max-h-[68%] max-w-[68%] -translate-y-1 object-contain"
                    : isTazaraLogo
                      ? "max-h-full max-w-full rounded-[0.9rem] object-cover"
                    : "max-h-full max-w-full object-contain"
                }
                height={64}
                src={item.markSrc}
                width={64}
              />
            ) : (
              item.mark
            )}
          </motion.div>
          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted">
            {statusLabels[item.status][locale]}
          </span>
        </div>
        <p className="font-mono text-xs uppercase text-muted-strong">
          {item.type[locale]}
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-tight text-foreground">
          {item.name}
        </h3>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted">
          <span>{item.category[locale]}</span>
          <motion.span
            animate={reduceMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
            transition={quickTransition}
          >
            +
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            animate={{ height: "auto", opacity: 1, y: 0 }}
            className="mt-5 grid gap-4 overflow-hidden border-t border-border pt-5 motion-ready-logo-panel"
            exit={{ height: 0, opacity: 0, y: -8 }}
            initial={{ height: 0, opacity: 0, y: -8 }}
            transition={reduceMotion ? { duration: 0 } : editorialTransition}
          >
            <p className="text-sm leading-6 text-muted">{item.concept[locale]}</p>
            <dl className="grid gap-3 text-sm">
              <div>
                <dt className="font-mono text-[0.65rem] uppercase text-muted-strong">
                  {locale === "es" ? "Uso" : "Usage"}
                </dt>
                <dd className="mt-1 leading-6 text-muted-strong">
                  {item.usage[locale]}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[0.65rem] uppercase text-muted-strong">
                  {locale === "es" ? "Relacion del sistema" : "System relation"}
                </dt>
                <dd className="mt-1 leading-6 text-muted-strong">
                  {item.relation[locale]}
                </dd>
              </div>
            </dl>
            <div className="grid gap-3">
              <motion.div
                className="rounded-xl border border-border bg-background/60 p-4"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={quickTransition}
              >
                <p className="mb-3 font-mono text-[0.65rem] uppercase text-muted">
                  {locale === "es" ? "Icono / marca" : "Icon / mark"}
                </p>
                <div
                  className={
                    isTazaraLogo
                      ? "grid min-h-24 place-items-center rounded-[1.5rem] border border-white/10 bg-[#050505] p-4"
                      : "grid min-h-24 place-items-center rounded-xl border border-border bg-background/70 p-4"
                  }
                >
                  {item.markSrc ? (
                    <Image
                      alt=""
                      className={
                        isLynxLogo
                          ? "max-h-14 max-w-[72%] -translate-y-1 object-contain"
                          : isTazaraLogo
                            ? "max-h-16 max-w-16 rounded-[1rem] object-cover"
                          : "max-h-16 max-w-full object-contain"
                      }
                      height={72}
                      src={item.markSrc}
                      width={72}
                    />
                  ) : (
                    <span className="font-mono text-2xl font-semibold">
                      {item.mark}
                    </span>
                  )}
                </div>
              </motion.div>

              {item.wordmarkSrc || item.logoSrc ? (
                <motion.div
                  className="rounded-xl border border-border bg-background/60 p-4"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ ...quickTransition, delay: 0.04 }}
                >
                  <p className="mb-3 font-mono text-[0.65rem] uppercase text-muted">
                    {item.wordmarkSrc
                      ? locale === "es"
                        ? "Wordmark / texto"
                        : "Wordmark / text"
                      : locale === "es"
                        ? "Logo completo"
                        : "Complete logo"}
                  </p>
                  <div
                    className={
                      isTazaraLogo
                        ? "grid min-h-24 place-items-center rounded-[1.5rem] border border-white/10 bg-[#050505] p-4"
                        : "grid min-h-24 place-items-center rounded-xl border border-border bg-background/70 p-4"
                    }
                  >
                    <Image
                      alt={item.assetAlt ?? ""}
                      className={
                        isLynxLogo
                          ? "max-h-14 max-w-full object-contain"
                          : isCommentraLogo
                            ? "max-h-20 max-w-full object-contain"
                          : "max-h-14 max-w-full object-contain"
                      }
                      height={96}
                      src={item.wordmarkSrc ?? item.logoSrc ?? ""}
                      width={240}
                    />
                  </div>
                </motion.div>
              ) : null}
            </div>
            <p className="rounded-xl border border-border bg-background/60 p-4 text-sm leading-6 text-muted">
              <span className="font-mono text-[0.65rem] uppercase text-muted-strong">
                {locale === "es" ? "Motion futuro" : "Future motion"}
              </span>
              <span className="mt-2 block">{item.motionPotential[locale]}</span>
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}
