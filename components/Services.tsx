"use client";

import React from "react";
import {
  Code2,
  Globe,
  Layers,
  Layout,
  Monitor,
  Palette,
  Search,
  Smartphone,
} from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

const iconMap: Record<
  ServiceItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  layout: Layout,
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  search: Search,
  monitor: Monitor,
  palette: Palette,
  code: Code2,
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative border-b border-neutral-200/80 py-20 sm:py-28 dark:border-[#27272A]/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Services"
          title="Solutions & Expertise"
          description="Focused UI/UX design, prototyping, visual design, and responsive frontend development services."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = iconMap[service.iconName];
            return (
              <Reveal key={service.id} delay={idx * 0.04}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-7 shadow-xs transition-all duration-300 hover:border-orange-500/50 dark:border-[#27272A] dark:bg-[#141417]">
                  <div>
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-orange-500 transition-transform group-hover:scale-105 group-hover:border-orange-500/50 dark:border-[#27272A] dark:bg-[#09090B]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <h3 className="mb-3 font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs leading-relaxed font-normal text-neutral-600 sm:text-sm dark:text-neutral-400">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-neutral-200/80 pt-5 text-xs text-neutral-500 dark:border-[#27272A] dark:text-[#A1A1AA]">
                    <span>Available for project</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
