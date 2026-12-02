"use client";

import React from "react";
import { Code2, Compass, PenTool, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";
import { SkillLogo } from "./SkillLogo";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "ui-ux": Compass,
  "design-tools": PenTool,
  development: Code2,
  "other-tools": Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-b border-neutral-200/80 bg-neutral-50/70 py-20 sm:py-28 dark:border-[#27272A]/70 dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Capabilities"
          title="Skills & Core Technologies"
          description="Disciplines, design tools, and development technologies I use to transform ideas into intuitive digital products."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Compass;
            return (
              <Reveal key={category.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:border-orange-500/50 sm:p-8 dark:border-[#27272A] dark:bg-[#141417] dark:hover:border-orange-500/50">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-2.5 text-orange-500 dark:border-[#27272A] dark:bg-neutral-900">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid flex-grow grid-cols-1 gap-3 border-t border-neutral-200/80 pt-6 sm:grid-cols-2 dark:border-[#27272A]">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="group flex items-center justify-between gap-2.5 rounded-xl border border-neutral-200/80 bg-neutral-50 px-3.5 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/50 dark:border-[#27272A] dark:bg-[#09090B]"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200/80 bg-white p-1.5 dark:border-[#27272A] dark:bg-neutral-900">
                            <SkillLogo
                              name={item.name}
                              className="h-full w-full grayscale opacity-75 transition-all duration-300 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100"
                            />
                          </div>
                          <span className="truncate text-sm font-medium text-neutral-800 dark:text-[#E4E4E7]">
                            {item.name}
                          </span>
                        </div>
                        <span className="shrink-0 rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-neutral-600 shadow-2xs dark:bg-[#111114] dark:text-[#A1A1AA]">
                          {item.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
