"use client";

import React from "react";
import {
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ABOUT_DATA, SITE_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-neutral-200/80 py-20 sm:py-28 dark:border-[#27272A]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="About Me"
          title="Crafting intuitive & accessible digital products"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Story + Standards */}
          <Reveal className="space-y-6 sm:space-y-8 lg:col-span-7">
            <div className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:space-y-6 sm:p-8 dark:border-[#27272A] dark:bg-[#141417]">
              <p className="font-display text-base leading-relaxed font-medium text-neutral-800 italic sm:text-xl dark:text-neutral-200">
                &ldquo;{ABOUT_DATA.heading}&rdquo;
              </p>
              <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-400">
                {ABOUT_DATA.profileDescription}
              </p>

              <div className="grid grid-cols-1 gap-3.5 border-t border-neutral-200/80 pt-4 sm:grid-cols-2 dark:border-[#27272A]">
                <div className="flex items-center gap-3 text-xs text-neutral-700 sm:text-sm dark:text-neutral-300">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-orange-500"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.location}</span>
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-center gap-3 text-xs text-neutral-700 transition hover:text-orange-600 sm:text-sm dark:text-neutral-300 dark:hover:text-orange-400"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-orange-500"
                    aria-hidden="true"
                  />
                  <span className="truncate">{SITE_CONFIG.email}</span>
                </a>
              </div>
            </div>

            {/* Design & Engineering Standards */}
            <div className="space-y-3.5 sm:space-y-4">
              <h3 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase sm:text-sm dark:text-neutral-400">
                Design &amp; Engineering Standards
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ABOUT_DATA.pillars.map((pillar) => (
                  <div
                    key={pillar}
                    className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white/80 p-3.5 text-xs font-medium text-neutral-800 sm:p-4 dark:border-[#27272A] dark:bg-neutral-900/60 dark:text-neutral-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: New Design Highlights & Focus Section */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:space-y-6 sm:p-8 dark:border-[#27272A] dark:bg-[#141417]">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase sm:text-sm dark:text-neutral-400">
                  Design &amp; Academic Snapshot
                </h3>
                <ShieldCheck
                  className="h-4 w-4 text-emerald-500"
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50 p-4 dark:border-[#27272A] dark:bg-neutral-900">
                  <div className="flex min-w-0 items-center gap-3">
                    <GraduationCap
                      className="h-4 w-4 shrink-0 text-orange-500"
                      aria-hidden="true"
                    />
                    <span className="truncate text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      M.E. CSE (2025 – 2027)
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-neutral-900 dark:text-white">
                    CGPA 9.14
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50 p-4 dark:border-[#27272A] dark:bg-neutral-900">
                  <div className="flex min-w-0 items-center gap-3">
                    <GraduationCap
                      className="h-4 w-4 shrink-0 text-orange-500"
                      aria-hidden="true"
                    />
                    <span className="truncate text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      B.E. CSE (Distinction)
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-neutral-900 dark:text-white">
                    CGPA 8.66
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50 p-4 dark:border-[#27272A] dark:bg-neutral-900">
                  <div className="flex min-w-0 items-center gap-3">
                    <Compass
                      className="h-4 w-4 shrink-0 text-orange-500"
                      aria-hidden="true"
                    />
                    <span className="truncate text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      Primary Craft
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-neutral-900 dark:text-white">
                    UI/UX &amp; Frontend
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50 p-4 dark:border-[#27272A] dark:bg-neutral-900">
                  <div className="flex min-w-0 items-center gap-3">
                    <Layers
                      className="h-4 w-4 shrink-0 text-orange-500"
                      aria-hidden="true"
                    />
                    <span className="truncate text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      Core Design Stack
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-neutral-900 dark:text-white">
                    Figma &amp; Adobe XD
                  </span>
                </div>
              </div>

              {/* Soft Skills Pills */}
              <div className="border-t border-neutral-200/80 pt-4 dark:border-[#27272A]">
                <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                  <Sparkles className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
                  Soft Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {ABOUT_DATA.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-[11px] font-medium text-neutral-700 dark:border-[#27272A] dark:bg-neutral-900 dark:text-neutral-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Current Focus Highlight Card */}
            <div className="space-y-2 rounded-2xl border border-neutral-200 bg-white p-5 text-neutral-900 shadow-xs transition-colors sm:p-6 dark:border-[#27272A] dark:bg-[#141417] dark:text-white">
              <span className="text-[11px] font-semibold tracking-wider text-orange-600 uppercase dark:text-orange-400">
                Current Focus
              </span>
              <h4 className="text-sm leading-relaxed font-semibold tracking-tight text-neutral-900 sm:text-base dark:text-neutral-100">
                Designing accessible Figma systems, UX case studies, and responsive
                frontend interfaces.
              </h4>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
