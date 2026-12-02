"use client";

import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-b border-neutral-200/80 bg-neutral-50/70 py-20 sm:py-28 dark:border-[#27272A]/70 dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Career Timeline"
          title="Work & Internship Experience"
          description="Hands-on UI/UX design, wireframing, usability research, and visual communication in collaborative environments."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[1px] bg-gradient-to-b from-orange-500 via-neutral-300 to-transparent sm:left-6 dark:via-[#27272A]"
          />

          <div className="space-y-8">
            {EXPERIENCE_TIMELINE.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <article className="relative pl-12 sm:pl-16">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-orange-500 bg-white shadow-[0_0_12px_rgba(249,115,22,0.55)] sm:left-[17px] dark:bg-[#09090B]"
                  />

                  <div className="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-orange-500/50 sm:p-8 dark:border-[#27272A] dark:bg-[#141417]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold tracking-[0.18em] text-orange-600 uppercase dark:text-orange-400">
                        {exp.index}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1 font-mono text-xs text-neutral-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-neutral-300">
                        <Calendar
                          className="h-3.5 w-3.5 text-orange-500"
                          aria-hidden="true"
                        />
                        {exp.period}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-neutral-900 dark:text-[#F5F5F5]">
                          {exp.role}
                        </h3>
                        <p className="mt-1 flex flex-wrap items-center gap-2 text-base font-medium text-orange-600 dark:text-orange-400">
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                          <span>{exp.company}</span>
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs text-neutral-600 sm:text-sm dark:text-[#A1A1AA]">
                        <MapPin
                          className="h-3.5 w-3.5 text-emerald-500"
                          aria-hidden="true"
                        />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-t border-neutral-200/80 pt-5 dark:border-[#27272A]">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-[#A1A1AA]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[11px] text-neutral-700 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#E4E4E7]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
