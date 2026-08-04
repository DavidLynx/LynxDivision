"use client";

import type { CSSProperties } from "react";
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
  const isBusinessOs = project.slug === "business-os";
  const hasPreview = Boolean(project.coverImage || project.previewImage || isBusinessOs);
  const previewAlt =
    project.imageAlt?.[locale] ??
    (locale === "es" ? `Vista previa de ${project.title}` : `${project.title} preview`);

  return (
    <motion.article
      animate="rest"
      className={`group relative flex min-h-full overflow-hidden flex-col justify-between rounded-[1rem] border border-border bg-surface/88 p-4 shadow-[var(--shadow-soft)] transition duration-300 hover:border-[color:var(--card-accent)] hover:bg-surface md:p-5 ${isBusinessOs ? "project-card-featured" : ""}`}
      initial="rest"
      style={{ "--card-accent": project.accent } as CSSProperties}
      transition={quickTransition}
      variants={reduceMotion ? undefined : cardHover}
      whileHover="hover"
      whileTap={reduceMotion ? undefined : "tap"}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[color:var(--card-accent)]"
        initial={false}
        variants={reduceMotion ? undefined : { rest: { scaleX: 0.18 }, hover: { scaleX: 1 } }}
      />

      <div>
        <button
          aria-label={locale === "es" ? `Abrir detalles de ${project.title}` : `Open ${project.title} details`}
          className="project-preview-trigger relative mb-6 block w-full overflow-hidden rounded-[1rem] border border-border bg-background text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--card-accent)]"
          onClick={() => onPreview(project)}
          type="button"
        >
          <div aria-hidden="true" className="absolute inset-x-0 top-0 z-30 flex h-9 items-center justify-between border-b border-white/10 bg-[#07101d]/92 px-3 text-white backdrop-blur">
            <span className="flex gap-1.5"><i className="size-1.5 rounded-full bg-white/35" /><i className="size-1.5 rounded-full bg-white/20" /><i className="size-1.5 rounded-full bg-white/15" /></span>
            <span className="max-w-[65%] truncate font-mono text-[0.58rem] uppercase tracking-[0.12em] text-white/60">{project.title}</span>
          </div>

          <motion.div
            className="project-preview-media absolute inset-x-0 bottom-0 top-9 z-0"
            variants={reduceMotion ? undefined : { rest: { scale: 1, y: 0 }, hover: { scale: 1.025, y: -3 } }}
          >
            {hasPreview ? (
              <Image
                alt={previewAlt}
                className={isBusinessOs ? "bg-[#07101d] object-contain object-center p-2" : "object-cover object-top"}
                fill
                loading="lazy"
                sizes={isBusinessOs ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 1280px) 31vw, (min-width: 768px) 46vw, 100vw"}
                src={project.coverImage ?? project.previewImage ?? ""}
              />
            ) : (
              <div className="grid h-full place-items-center bg-[#07101d] p-6 text-center text-white/70">
                <ProjectMark project={project} />
              </div>
            )}
          </motion.div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(180deg,transparent_45%,rgba(3,8,16,0.82)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07101d]/80 px-3 py-1.5 text-[0.68rem] font-semibold text-white backdrop-blur">
              <span className="grid size-5 place-items-center overflow-hidden rounded-md bg-white/10 p-1"><ProjectMark project={project} /></span>
              {locale === "es" ? "Ver detalles" : "View details"}
            </span>
            <span className="rounded-full border border-[color:var(--card-accent)] bg-[#07101d]/80 px-3 py-1.5 text-[0.68rem] font-semibold text-white backdrop-blur">
              {statusLabels[project.status][locale]}
            </span>
          </div>
        </button>

        <div className="mb-3 flex flex-wrap items-center gap-2">
          {project.category[locale].map((category, index) => (
            <span
              className={index === 0 ? "font-mono text-xs uppercase text-[color:var(--card-accent)]" : "rounded-full border border-border px-2.5 py-1 text-[0.7rem] text-muted"}
              key={category}
            >
              {category}
            </span>
          ))}
        </div>

        <h3 className="text-2xl font-semibold leading-[1.02] text-foreground md:text-[1.7rem]">{project.title}</h3>
        <p className="mt-4 text-sm leading-6 text-muted">{project.description[locale]}</p>
        <motion.div
          className="mt-4 border-l border-[color:var(--card-accent)] pl-4 text-sm leading-6 text-muted-strong"
          variants={reduceMotion ? undefined : { rest: { x: 0 }, hover: { x: 3 } }}
        >
          <span className="mb-1 block font-mono text-[0.65rem] uppercase text-[color:var(--card-accent)]">
            {locale === "es" ? "Qué demuestra" : "What it proves"}
          </span>
          {project.impact[locale]}
        </motion.div>
      </div>

      <div className="mt-7">
        <div className="flex flex-wrap gap-2">
          {project.tags[locale].map((tag) => <Tag key={tag}>{tag}</Tag>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <button
            className="inline-flex min-h-11 items-center rounded-full border border-border px-4 font-semibold text-foreground transition hover:border-[color:var(--card-accent)] hover:text-[color:var(--card-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--card-accent)]"
            onClick={() => onPreview(project)}
            type="button"
          >
            {locale === "es" ? "Ver detalles" : "View details"}
          </button>
          {project.liveUrl ? (
            <a
              className="inline-flex min-h-11 items-center rounded-full border border-[color:var(--card-accent)] px-4 font-semibold text-foreground transition hover:bg-[color:var(--card-accent)] hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--card-accent)]"
              href={project.liveUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              {project.ctaLabel?.[locale] ?? (locale === "es" ? "Ver proyecto" : "View project")}
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center text-sm text-muted">{statusLabels[project.status][locale]}</span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectMark({ project }: { project: Project }) {
  if (project.logoSrc) {
    return <Image alt="" className={`max-h-full max-w-full object-contain ${project.slug === "business-os" ? "brightness-0 invert" : ""}`} height={56} src={project.logoSrc} width={56} />;
  }

  return project.title.split(" ").map((word) => word[0]).join("").slice(0, 3);
}
