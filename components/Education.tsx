"use client";

import React from "react";
import { Calendar, GraduationCap } from "lucide-react";
import { EDUCATION_TIMELINE } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export default function Education() {
  return (
    <section
      id="education"
      className="relative border-b border-neutral-200/80 py-20 sm:py-28 dark:border-[#27272A]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Academic Journey"
          title="Education & Qualifications"
          description="Computer Science and Engineering academic foundation supporting user-centered product architecture."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[1px] bg-gradient-to-b from-orange-500 via-neutral-300 to-transparent sm:left-6 dark:via-[#27272A]"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.07}>
                <article className="relative pl-12 sm:pl-16">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-[9px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-orange-500 bg-white shadow-[0_0_12px_rgba(249,115,22,0.55)] sm:left-[17px] dark:bg-[#09090B]"
                  />

                  <div className="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-orange-500/50 sm:p-8 dark:border-[#27272A] dark:bg-[#141417]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1 font-mono text-xs font-medium text-orange-600 dark:text-orange-400">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.period}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[11px] text-neutral-600 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {edu.status}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <h3 className="flex items-center gap-2 font-display text-xl font-bold text-neutral-900 sm:text-2xl dark:text-[#F5F5F5]">
                          <GraduationCap
                            className="h-5 w-5 shrink-0 text-orange-500"
                            aria-hidden="true"
                          />
                          <span>{edu.degree}</span>
                        </h3>
                        <p className="mt-1 text-sm font-medium text-neutral-600 sm:text-base dark:text-[#A1A1AA]">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="shrink-0 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-left sm:text-right dark:border-[#27272A] dark:bg-[#09090B]">
                        <p className="font-mono text-[10px] tracking-wider text-neutral-500 uppercase dark:text-[#A1A1AA]">
                          Grade Score
                        </p>
                        <p className="mt-0.5 font-display text-base font-bold text-neutral-900 dark:text-[#F5F5F5]">
                          {edu.score}
                        </p>
                      </div>
                    </div>

                    {edu.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-neutral-200/80 pt-4 text-sm text-neutral-600 dark:border-[#27272A]/80 dark:text-[#A1A1AA]">
                        {edu.highlights.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    )}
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
