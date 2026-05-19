"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import { statusLabels } from "@/data/locales";
import type { Project } from "@/data/projects";
import { editorialTransition, quickTransition } from "@/lib/motion";

type ProjectPreviewDialogProps = {
  project: Project | null;
  locale: Locale;
  onClose: () => void;
};

export function ProjectPreviewDialog({
  project,
  locale,
  onClose,
}: ProjectPreviewDialogProps) {
  const reduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    setActiveImage(project.previewImage ?? project.coverImage);
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, project]);

  const imageAlt =
    project?.imageAlt?.[locale] ??
    (project
      ? locale === "es"
        ? `Vista previa de ${project.title}`
        : `${project.title} preview`
      : "");

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          animate={{ opacity: 1 }}
          aria-labelledby={`project-preview-${project.slug}`}
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-background/88 px-4 py-6 backdrop-blur-xl md:px-8"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          transition={quickTransition}
        >
          <motion.div
            animate={
              reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
            }
            className="relative w-full max-w-6xl overflow-hidden rounded-[1.5rem] border border-border bg-surface shadow-2xl shadow-black/50"
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 14 }
            }
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 18 }
            }
            onClick={(event) => event.stopPropagation()}
            style={{ "--preview-accent": project.accent } as CSSProperties}
            transition={editorialTransition}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-[color:var(--preview-accent)]"
            />
            <button
              aria-label={
                locale === "es"
                  ? `Cerrar vista previa de ${project.title}`
                  : `Close ${project.title} preview`
              }
              className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-border bg-background/80 font-mono text-sm text-foreground backdrop-blur transition hover:border-[color:var(--preview-accent)] hover:text-[color:var(--preview-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--preview-accent)]"
              onClick={onClose}
              ref={closeButtonRef}
              type="button"
            >
              Esc
            </button>

            <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative min-h-[18rem] overflow-hidden border-b border-border bg-background lg:min-h-[38rem] lg:border-b-0 lg:border-r">
                {activeImage ? (
                  <Image
                    alt={imageAlt}
                    className="object-cover"
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    src={activeImage}
                  />
                ) : (
                  <div className="grid h-full min-h-[18rem] place-items-center bg-[radial-gradient(circle_at_50%_0%,color-mix(in_srgb,var(--preview-accent)_22%,transparent),transparent_42%),#070707] p-8">
                    <div className="grid size-24 place-items-center rounded-3xl border border-border bg-surface p-4 font-mono text-lg font-semibold text-foreground">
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
                    </div>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(0,0,0,0.62)_100%)]"
                />
              </div>

              <div className="flex flex-col p-5 md:p-8">
                <div className="mb-6 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[color:var(--preview-accent)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--preview-accent)]">
                    {project.category[locale][0]}
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-strong">
                    {statusLabels[project.status][locale]}
                  </span>
                </div>

                <h3
                  className="max-w-xl text-4xl font-semibold leading-[0.98] tracking-[-0.035em] text-foreground md:text-6xl"
                  id={`project-preview-${project.slug}`}
                >
                  {project.title}
                </h3>
                <p className="mt-6 text-base leading-7 text-muted md:text-lg">
                  {project.description[locale]}
                </p>
                <div className="mt-6 border-l border-[color:var(--preview-accent)] pl-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-[color:var(--preview-accent)]">
                    {locale === "es" ? "Lo que demuestra" : "What it proves"}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted-strong">
                    {project.impact[locale]}
                  </p>
                </div>
                <p className="mt-6 text-sm leading-6 text-muted">
                  {project.story[locale]}
                </p>

                {project.galleryImages.length > 1 ? (
                  <div className="mt-7 flex gap-3 overflow-x-auto pb-1">
                    {project.galleryImages.map((image) => (
                      <button
                        aria-label={
                          locale === "es"
                            ? `Ver imagen de ${project.title}`
                            : `View ${project.title} image`
                        }
                        className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border border-border transition hover:border-[color:var(--preview-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--preview-accent)]"
                        key={image}
                        onClick={() => setActiveImage(image)}
                        type="button"
                      >
                        <Image
                          alt=""
                          className="object-cover"
                          fill
                          sizes="7rem"
                          src={image}
                        />
                      </button>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto pt-8">
                  {project.liveUrl ? (
                    <a
                      aria-label={
                        locale === "es"
                          ? `Abrir sitio en vivo de ${project.title}`
                          : `Open live site for ${project.title}`
                      }
                      className="inline-flex min-h-11 items-center rounded-full border border-[color:var(--preview-accent)] px-5 text-sm font-semibold text-foreground transition hover:bg-[color:var(--preview-accent)] hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--preview-accent)]"
                      href={project.liveUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {locale === "es" ? "Abrir sitio en vivo" : "Open live site"}
                    </a>
                  ) : (
                    <span className="text-sm text-muted">
                      {locale === "es"
                        ? "Vista publica pendiente."
                        : "Public preview pending."}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
