"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { statusLabels } from "@/data/locales";
import type { Project } from "@/data/projects";
import { Tag } from "@/components/ui/Tag";
import { cardHover, quickTransition } from "@/lib/motion";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  onPreview: (project: Project) => void;
};

export function ProjectCard({ project, locale, onPreview }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const hasPreview = Boolean(project.coverImage || project.previewImage);
  const previewAlt =
    project.imageAlt?.[locale] ??
    (locale === "es"
      ? `Vista previa de ${project.title}`
      : `${project.title} preview`);

  return (
    <motion.article
      animate="rest"
      className="group relative flex min-h-full overflow-hidden flex-col justify-between rounded-[1rem] border border-border bg-surface/88 p-4 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-[color:var(--card-accent)] hover:bg-surface md:p-5"
      initial="rest"
      style={{ "--card-accent": project.accent } as CSSProperties}
      transition={quickTransition}
      variants={reduceMotion ? undefined : cardHover}
      whileFocus="hover"
      whileHover="hover"
      whileTap={reduceMotion ? undefined : "tap"}
    >
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[color:var(--card-accent)] opacity-0 transition group-hover:opacity-100"
        aria-hidden="true"
        initial={false}
        variants={reduceMotion ? undefined : { rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
      />
      <div>
        <button
          aria-label={
            locale === "es"
              ? `Abrir vista previa de ${project.title}`
              : `Open ${project.title} preview`
          }
          className="project-preview-trigger relative mb-6 block w-full overflow-hidden rounded-[1rem] border border-border bg-background text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--card-accent)]"
          data-preview-open={isPreviewOpen}
          onBlur={() => setIsPreviewOpen(false)}
          onClick={() => onPreview(project)}
          onFocus={() => setIsPreviewOpen(true)}
          onFocusCapture={() => setIsPreviewOpen(true)}
          onMouseEnter={() => setIsPreviewOpen(true)}
          onMouseLeave={() => setIsPreviewOpen(false)}
          onMouseOver={() => setIsPreviewOpen(true)}
          onPointerEnter={() => setIsPreviewOpen(true)}
          onPointerLeave={() => setIsPreviewOpen(false)}
          type="button"
        >
          <motion.div
            className="project-preview-media absolute inset-0 z-0"
            variants={
              reduceMotion
                ? undefined
                : {
                    rest: { scale: 0.98, y: 10 },
                    hover: { scale: 1.035, y: -4 },
                  }
            }
          >
            {hasPreview ? (
              <Image
                alt={previewAlt}
                className="object-cover opacity-90 saturate-[0.92] transition duration-500 group-hover/preview:opacity-100 group-hover/preview:saturate-100"
                fill
                sizes="(min-width: 1280px) 31vw, (min-width: 768px) 46vw, 100vw"
                src={project.coverImage ?? project.previewImage ?? ""}
              />
            ) : null}
          </motion.div>
          <div className="project-preview-cover absolute inset-0 z-10 grid place-items-center bg-[radial-gradient(circle_at_50%_20%,color-mix(in_srgb,var(--card-accent)_20%,transparent),transparent_46%),#0a0a0a] p-5">
            <div className="grid gap-3 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-[rgba(255,255,255,0.25)] bg-[color:#fff] p-2 font-mono text-sm font-semibold text-ink">
                {project.logoSrc ? (
                  <Image
                    alt=""
                    className="max-h-full max-w-full object-contain"
                    height={56}
                    src={project.logoSrc}
                    width={56}
                  />
                ) : (
                  project.title
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 3)
                )}
              </span>
              <span className="font-mono text-[0.68rem] uppercase text-muted-strong">
                {hasPreview
                  ? locale === "es"
                    ? "Caso visual"
                    : "Visual case"
                  : locale === "es"
                    ? "Ver caso"
                    : "View case"}
              </span>
            </div>
          </div>
          <div className="project-preview-meta absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 bg-gradient-to-t from-background/92 via-background/45 to-transparent p-3">
            <span className="rounded-full border border-[rgba(255,255,255,0.15)] bg-background/70 px-3 py-1 text-[0.68rem] font-semibold uppercase text-foreground backdrop-blur">
              {locale === "es" ? "Vista previa" : "Preview"}
            </span>
            <span className="rounded-full border border-[color:var(--card-accent)] bg-background/70 px-3 py-1 text-[0.68rem] font-semibold text-foreground backdrop-blur">
              {statusLabels[project.status][locale]}
            </span>
          </div>
        </button>

        <div className="mb-5 flex items-start justify-between gap-4">
          <motion.div
            className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-[color:#fff] p-2 font-mono text-sm font-semibold text-ink"
            aria-hidden="true"
            variants={
              reduceMotion
                ? undefined
                : { rest: { rotate: 0, y: 0 }, hover: { rotate: -2, y: -2 } }
            }
          >
            {project.logoSrc ? (
              <Image
                alt=""
                className="max-h-full max-w-full object-contain"
                height={48}
                src={project.logoSrc}
                width={48}
              />
            ) : (
              project.title
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 3)
            )}
          </motion.div>
          <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-strong">
            {statusLabels[project.status][locale]}
          </span>
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {project.category[locale].map((category, index) => (
            <span
              className={
                index === 0
                  ? "font-mono text-xs uppercase text-[color:var(--card-accent)]"
                  : "rounded-full border border-border px-2.5 py-1 text-[0.7rem] text-muted"
              }
              key={category}
            >
              {category}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-semibold leading-[1.02] text-foreground md:text-[1.7rem]">
          {project.title}
        </h3>
        <p className="mt-4 text-sm leading-6 text-muted">
          {project.description[locale]}
        </p>
        <motion.div
          className="mt-4 border-l border-[color:var(--card-accent)] pl-4 text-sm leading-6 text-muted-strong opacity-95"
          variants={
            reduceMotion
              ? undefined
              : { rest: { x: 0 }, hover: { x: 3 } }
          }
        >
          <span className="mb-1 block font-mono text-[0.65rem] uppercase text-[color:var(--card-accent)]">
            {locale === "es" ? "Capacidad" : "Capability"}
          </span>
          {project.impact[locale]}
        </motion.div>
      </div>

      <div className="mt-7">
        <div className="flex flex-wrap gap-2">
          {project.tags[locale].map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <button
            className="inline-flex min-h-10 items-center rounded-full border border-border px-4 font-semibold text-foreground transition hover:border-[color:var(--card-accent)] hover:text-[color:var(--card-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--card-accent)]"
            onClick={() => onPreview(project)}
            type="button"
          >
            {locale === "es" ? "Ver detalles" : "View details"}
          </button>
          {project.liveUrl ? (
            <a
              className="inline-flex min-h-10 items-center rounded-full border border-[color:var(--card-accent)] px-4 font-semibold text-foreground transition hover:bg-[color:var(--card-accent)] hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--card-accent)]"
              href={project.liveUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {project.ctaLabel?.[locale] ?? (locale === "es" ? "Ver proyecto" : "View project")}
            </a>
          ) : (
            <span className="inline-flex min-h-10 items-center text-sm text-muted">
              {statusLabels[project.status][locale]}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
