"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/data/locales";
import type { Project } from "@/data/projects";
import { editorialTransition, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { ProjectCard } from "./ProjectCard";
import { ProjectPreviewDialog } from "./ProjectPreviewDialog";

type ProjectGridProps = {
  projects: Project[];
  locale: Locale;
};

export function ProjectGrid({ projects, locale }: ProjectGridProps) {
  const reduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <motion.div
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        initial={reduceMotion ? "visible" : "hidden"}
        variants={staggerContainer}
        viewport={viewportOnce}
        whileInView="visible"
      >
        {projects.map((project) => (
          <motion.div
            className={project.slug === "business-os" ? "md:col-span-2 xl:col-span-2" : undefined}
            key={project.slug}
            transition={editorialTransition}
            variants={fadeUp}
          >
            <ProjectCard
              locale={locale}
              onPreview={setSelectedProject}
              project={project}
            />
          </motion.div>
        ))}
      </motion.div>
      <ProjectPreviewDialog
        locale={locale}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </>
  );
}
