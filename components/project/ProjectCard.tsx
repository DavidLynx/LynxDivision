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
      className="group relative flex min-h-full overflow-hidden flex-col justify-between rounded-[1.35rem] border border-border bg-surface/70 p-4 transition duration-300 hover:-translate-y-1 hover:border-[color:var(--card-accent)] hover:bg-surface md:p-5"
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
              <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-border bg-surface p-2 font-mono text-sm font-semibold text-foreground">
                {project.logoSrc ? (
                  <img
                    alt=""
                    className="max-h-full max-w-full object-contain"
                    src={project.logoSrc}
                  />
                ) : (
                  project.title
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 3)
                )}
              </span>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-muted-strong">
                {hasPreview
                  ? locale === "es"
                    ? "Hover para ver"
                    : "Hover to reveal"
                  : locale === "es"
                    ? "Preview pendiente"
                    : "Preview pending"}
              </span>
            </div>
          </div>
          <div className="project-preview-meta absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-3 bg-gradient-to-t from-background/92 via-background/45 to-transparent p-3">
            <span className="rounded-full border border-white/15 bg-background/70 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-foreground backdrop-blur">
              {locale === "es" ? "Vista previa" : "Preview"}
            </span>
            <span className="rounded-full border border-[color:var(--card-accent)] bg-background/70 px-3 py-1 text-[0.68rem] font-semibold text-foreground backdrop-blur">
              {statusLabels[project.status][locale]}
            </span>
          </div>
        </button>

        <div className="mb-5 flex items-start justify-between gap-4">
          <motion.div
            className="grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-background p-2 font-mono text-sm font-semibold text-foreground"
            aria-hidden="true"
            variants={
              reduceMotion
                ? undefined
                : { rest: { rotate: 0, y: 0 }, hover: { rotate: -2, y: -2 } }
            }
          >
            {project.logoSrc ? (
              <img
                alt=""
                className="max-h-full max-w-full object-contain"
                src={project.logoSrc}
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
                  ? "font-mono text-xs uppercase tracking-[0.22em] text-[color:var(--card-accent)]"
                  : "rounded-full border border-border px-2.5 py-1 text-[0.7rem] text-muted"
              }
              key={category}
            >
              {category}
            </span>
          ))}
        </div>
        <h3 className="text-2xl font-semibold leading-[1.02] tracking-[-0.02em] text-foreground md:text-[1.7rem]">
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
          <span className="mb-1 block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[color:var(--card-accent)]">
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
            {locale === "es" ? "Ver preview" : "View preview"}
          </button>
          {project.liveUrl ? (
            <a
              className="inline-flex min-h-10 items-center rounded-full border border-[color:var(--card-accent)] px-4 font-semibold text-foreground transition hover:bg-[color:var(--card-accent)] hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--card-accent)]"
              href={project.liveUrl}
              rel="noreferrer"
              target="_blank"
            >
              {locale === "es" ? "Ver en vivo" : "View live"}
            </a>
          ) : (
            <span className="text-muted">
              {locale === "es" ? "URL pendiente" : "URL pending"}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
