"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalMode, setModalMode] = useState<"case-study" | "preview">("case-study");
  const [showAllProjects, setShowAllProjects] = useState(false);

  const visibleProjects = showAllProjects ? PROJECTS : PROJECTS.slice(0, 4);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleOpenProject = (project: ProjectItem) => {
    if (project.projectUrl) {
      window.open(project.projectUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setModalMode("preview");
    setSelectedProject(project);
  };

  const handleOpenCaseStudy = (project: ProjectItem) => {
    if (project.caseStudyUrl) {
      window.open(project.caseStudyUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setModalMode("case-study");
    setSelectedProject(project);
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-neutral-200/80 py-20 sm:py-28 dark:border-[#27272A]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
            <div>
              <span className="mb-2 block text-xs font-semibold tracking-wider text-orange-600 uppercase dark:text-orange-400">
                Selected Works
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-5xl dark:text-white">
                Featured Projects
              </h2>
            </div>
            <span className="font-mono text-xs text-neutral-500 sm:text-sm dark:text-neutral-400">
              {PROJECTS.length} Curated Works
            </span>
          </div>
        </Reveal>

        <div className="space-y-12 lg:space-y-20">
          {visibleProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.04}>
              <article className="group grid grid-cols-1 items-center gap-6 rounded-3xl border border-neutral-200 bg-white p-5 shadow-xs transition-all hover:border-orange-500/50 sm:p-8 lg:grid-cols-12 lg:gap-12 dark:border-[#27272A] dark:bg-[#141417]">
                {/* High-Clarity Uncropped Mockup Preview */}
                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200/80 bg-neutral-100 dark:border-[#27272A] dark:bg-neutral-900">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 rounded-full border border-neutral-200/80 bg-white/95 px-3 py-1 text-[10px] font-semibold text-neutral-900 shadow-xs backdrop-blur-md sm:top-4 sm:left-4 sm:text-[11px] dark:border-[#27272A] dark:bg-neutral-900/95 dark:text-white">
                      <Sparkles
                        className="h-3 w-3 text-orange-500"
                        aria-hidden="true"
                      />
                      <span>{project.index}</span>
                    </div>
                  </div>
                </div>

                {/* Details Column */}
                <div
                  className={`flex flex-col justify-center space-y-4 sm:space-y-6 lg:col-span-5 ${
                    idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div>
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-orange-600 uppercase sm:text-xs dark:text-orange-400">
                      {project.category}
                    </span>
                    <h3 className="font-display text-xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed font-normal text-neutral-600 sm:text-sm dark:text-neutral-400">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1 sm:gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-neutral-200/80 bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700 sm:text-xs dark:border-[#27272A] dark:bg-neutral-900 dark:text-neutral-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col items-stretch gap-3 border-t border-neutral-200/80 pt-4 sm:flex-row sm:items-center dark:border-[#27272A]">
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project)}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-neutral-800 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
                    >
                      <span>View Project</span>
                      {project.projectUrl ? (
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {project.hasCaseStudy && (
                      <button
                        type="button"
                        onClick={() => handleOpenCaseStudy(project)}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 px-5 py-2.5 text-xs font-semibold text-neutral-800 transition-all hover:border-orange-500/60 hover:bg-neutral-200/80 active:scale-95 dark:border-[#27272A] dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-orange-500/60 dark:hover:bg-neutral-800"
                      >
                        <BookOpen
                          className="h-3.5 w-3.5 text-orange-500"
                          aria-hidden="true"
                        />
                        <span>View Case Study</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* View All Projects Toggle Button at Bottom */}
        {PROJECTS.length > 4 && (
          <div className="mt-12 flex justify-center lg:mt-16">
            <button
              type="button"
              onClick={() => setShowAllProjects((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-neutral-200 bg-white px-7 py-3.5 text-sm font-semibold text-neutral-900 shadow-xs transition-all hover:border-orange-500/60 hover:bg-neutral-50 active:scale-95 dark:border-[#27272A] dark:bg-[#141417] dark:text-white dark:hover:border-orange-500/60 dark:hover:bg-neutral-900"
            >
              <span>
                {showAllProjects
                  ? "Show Fewer Projects"
                  : `View All Projects (${PROJECTS.length})`}
              </span>
              {showAllProjects ? (
                <ChevronUp className="h-4 w-4 text-orange-500" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-orange-500" aria-hidden="true" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Interactive Case Study & Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-[#27272A] dark:bg-[#141417]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-[#27272A]">
                <div>
                  <span className="font-mono text-xs tracking-[0.18em] text-orange-600 uppercase dark:text-orange-400">
                    {modalMode === "case-study" ? "UX Case Study" : "Project Overview"} •{" "}
                    {selectedProject.period}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-neutral-900 sm:text-3xl dark:text-[#F5F5F5]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-[#A1A1AA]">
                    {selectedProject.category}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 transition hover:border-orange-500 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F5F5F5]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 dark:border-[#27272A] dark:bg-[#09090B]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-mono text-xs tracking-[0.18em] text-orange-600 uppercase dark:text-orange-400">
                    Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700 sm:text-base dark:text-[#E4E4E7]">
                    {selectedProject.caseStudy.overview}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-[#27272A] dark:bg-[#09090B]">
                    <h4 className="font-mono text-xs tracking-[0.16em] text-orange-600 uppercase dark:text-orange-400">
                      Problem / Challenge
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1A1AA]">
                      {selectedProject.caseStudy.challenge}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-[#27272A] dark:bg-[#09090B]">
                    <h4 className="font-mono text-xs tracking-[0.16em] text-emerald-600 uppercase dark:text-emerald-400">
                      Design Approach
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-[#A1A1AA]">
                      {selectedProject.caseStudy.approach}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-[#27272A] dark:bg-[#09090B]">
                    <h4 className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-neutral-700 uppercase dark:text-neutral-300">
                      <Layers className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
                      Deliverables
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {selectedProject.caseStudy.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-neutral-700 dark:text-[#E4E4E7]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-[#27272A] dark:bg-[#09090B]">
                    <h4 className="font-mono text-xs tracking-[0.16em] text-neutral-700 uppercase dark:text-neutral-300">
                      UX Principles &amp; Tools
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedProject.caseStudy.uxPrinciples.map((p) => (
                        <span
                          key={p}
                          className="rounded-full border border-orange-500/35 bg-orange-500/10 px-3 py-1 font-mono text-[11px] text-orange-600 dark:text-orange-400"
                        >
                          {p}
                        </span>
                      ))}
                      {selectedProject.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-neutral-200 bg-white px-3 py-1 font-mono text-[11px] text-neutral-700 dark:border-[#27272A] dark:bg-[#111114] dark:text-[#E4E4E7]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {selectedProject.projectUrl && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-[#27272A] dark:bg-[#09090B]/90">
                    <span className="text-xs text-neutral-600 dark:text-[#A1A1AA]">
                      View full presentation and screens on external platform.
                    </span>
                    <a
                      href={selectedProject.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-orange-600"
                    >
                      <span>Open External Link</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
