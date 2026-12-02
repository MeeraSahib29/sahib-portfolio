"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Download,
  RotateCw,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { BrandSocialIcon } from "./BrandIcons";
import { MagneticWrapper } from "./MotionPrimitives";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [personaFlipped, setPersonaFlipped] = useState(false);

  const togglePersona = () => setPersonaFlipped((prev) => !prev);

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      togglePersona();
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[94vh] flex-col justify-between overflow-hidden border-b border-neutral-200/80 pt-24 pb-10 sm:pt-28 sm:pb-12 dark:border-[#27272A]/70"
    >
      {/* Subtle architectural background grid & warm orange aura */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[120px]"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-grow items-center px-4 sm:px-6">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="flex flex-col items-start lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-[11px] font-medium text-neutral-800 shadow-xs sm:mb-7 sm:text-xs dark:border-[#27272A] dark:bg-[#111114] dark:text-[#E4E4E7]"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>{SITE_CONFIG.availabilityLabel}</span>
            </motion.div>

            {/* Primary Name Element */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mb-3 font-display text-3xl leading-[1.06] font-bold tracking-tight text-neutral-900 sm:mb-4 sm:text-5xl md:text-6xl dark:text-white"
            >
              {SITE_CONFIG.fullName}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mb-3 font-display text-lg font-semibold tracking-tight text-orange-600 sm:text-2xl dark:text-orange-400"
            >
              {SITE_CONFIG.roleLabel}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mb-4 text-sm font-medium text-neutral-800 sm:text-base dark:text-neutral-200"
            >
              {SITE_CONFIG.heroTagline}
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mb-8 max-w-2xl text-sm leading-relaxed font-normal text-neutral-600 sm:mb-10 sm:text-base dark:text-neutral-400"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            {/* Primary & Secondary CTA */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mb-9 flex w-full flex-col items-stretch gap-3.5 sm:mb-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="group flex cursor-pointer items-center justify-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-neutral-800 active:scale-95 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
                >
                  <span>Explore My Work</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={SITE_CONFIG.resumePath}
                  download={SITE_CONFIG.resumeDownloadName}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-7 py-3.5 text-sm font-medium text-neutral-900 transition-all hover:border-orange-500/60 hover:bg-neutral-100 active:scale-95 dark:border-[#27272A] dark:bg-[#111114] dark:text-white dark:hover:border-orange-500/60 dark:hover:bg-[#18181D]"
                >
                  <span>Download Resume</span>
                  <Download
                    className="h-4 w-4 text-orange-500"
                    aria-hidden="true"
                  />
                </a>
              </MagneticWrapper>
            </motion.div>

            {/* Connect Strip — Logo-Only Circular Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="flex w-full max-w-md items-center gap-4 border-t border-neutral-200/80 pt-4 sm:gap-5 dark:border-[#27272A]/80"
            >
              <span className="text-xs font-medium tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                Connect
              </span>
              <div className="flex items-center gap-2.5 sm:gap-3">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.id}
                    href={s.url || "#contact"}
                    target={s.url ? "_blank" : undefined}
                    rel={s.url ? "noopener noreferrer" : undefined}
                    aria-label={s.label}
                    title={s.label}
                    className="rounded-full border border-neutral-200 bg-white p-2.5 text-neutral-600 transition-all hover:border-orange-500/60 hover:text-orange-600 dark:border-[#27272A] dark:bg-[#111114] dark:text-neutral-400 dark:hover:border-orange-500/60 dark:hover:text-orange-400"
                  >
                    <BrandSocialIcon id={s.id} className="h-4 w-4" />
                  </a>
                ))}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label="Email"
                  title="Email"
                  className="rounded-full border border-neutral-200 bg-white p-2.5 text-neutral-600 transition-all hover:border-emerald-500/60 hover:text-emerald-600 dark:border-[#27272A] dark:bg-[#111114] dark:text-neutral-400 dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
                >
                  <BrandSocialIcon id="mail" className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive 4:5 Persona Flip Card (Flips on Cursor Hover & Tap) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[420px]">
              {/* Hover + Click + Keyboard 4:5 Flip Container */}
              <div
                role="button"
                tabIndex={0}
                aria-pressed={personaFlipped}
                aria-label="Interactive designer persona card. Hover or tap to flip."
                onMouseEnter={() => setPersonaFlipped(true)}
                onMouseLeave={() => setPersonaFlipped(false)}
                onClick={togglePersona}
                onKeyDown={handleCardKeyDown}
                className="group perspective-1200 relative aspect-[4/5] w-full cursor-pointer rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <div
                  className={`preserve-3d relative h-full w-full rounded-3xl border border-neutral-200 bg-white shadow-xl transition-transform duration-700 dark:border-[#27272A] dark:bg-[#141417] ${
                    personaFlipped ? "rotate-y-180" : ""
                  }`}
                >
                  {/* FRONT FACE — Portrait Placeholder */}
                  <div className="backface-hidden absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl">
                    <Image
                      src={SITE_CONFIG.portraitImage}
                      alt="Mohamed Meera Sahib A — Portrait placeholder"
                      fill
                      priority
                      unoptimized
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"
                    />

                    {/* Top-right Flip Pill */}
                    <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[10px] font-semibold text-white shadow-xs backdrop-blur-md sm:top-4 sm:right-4 sm:text-[11px]">
                      <RotateCw
                        className="h-3 w-3 text-orange-400"
                        aria-hidden="true"
                      />
                      <span>Hover / Tap to Flip</span>
                    </div>

                    {/* Bottom Identity Glass Card */}
                    <div className="absolute right-4 bottom-4 left-4 z-10 flex items-center justify-between rounded-2xl border border-neutral-200/70 bg-white/92 p-3.5 backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-5 sm:p-4 dark:border-[#27272A] dark:bg-neutral-900/90">
                      <div>
                        <h2 className="font-display text-xs font-bold text-neutral-900 sm:text-sm dark:text-white">
                          {SITE_CONFIG.fullName}
                        </h2>
                        <p className="text-[10px] text-neutral-600 sm:text-[11px] dark:text-neutral-400">
                          {SITE_CONFIG.location}
                        </p>
                      </div>
                      <span className="rounded-md bg-orange-500/12 px-2.5 py-1 text-[9px] font-semibold tracking-wider text-orange-600 uppercase sm:text-[10px] dark:text-orange-400">
                        Engineer
                      </span>
                    </div>
                  </div>

                  {/* BACK FACE — Persona Dossier */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl border border-orange-500/40 bg-white p-5 shadow-2xl sm:p-7 dark:border-[#27272A] dark:bg-[#141417]">
                    <div>
                      <div className="mb-3 flex items-center justify-between border-b border-neutral-200 pb-3 sm:mb-4 sm:pb-4 dark:border-[#27272A]">
                        <div>
                          <span className="block font-mono text-[9px] text-neutral-400 sm:text-[10px]">
                            01
                          </span>
                          <h3 className="text-[11px] font-bold tracking-wider text-neutral-900 uppercase sm:text-xs dark:text-white">
                            DESIGNER PERSONA
                          </h3>
                        </div>
                        <Sparkles
                          className="h-4 w-4 text-orange-500"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="grid grid-cols-12 items-start gap-3 sm:gap-4">
                        {/* Left Mini Spec Column */}
                        <div className="col-span-5 space-y-2.5">
                          <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-[#27272A] dark:bg-neutral-900">
                            <Image
                              src={SITE_CONFIG.portraitImage}
                              alt="Designer thumbnail"
                              fill
                              unoptimized
                              className="object-cover object-top"
                            />
                          </div>
                          <div className="text-left">
                            <p className="text-xs leading-tight font-bold text-neutral-900 sm:text-sm dark:text-white">
                              {SITE_CONFIG.fullName}
                            </p>
                            <span className="mt-0.5 block text-[9px] font-semibold text-orange-600 sm:text-[10px] dark:text-orange-400">
                              UI/UX &amp; Frontend
                            </span>
                          </div>
                          <div className="space-y-1 border-t border-neutral-200 pt-1.5 text-[10px] sm:text-[11px] dark:border-[#27272A]">
                            <div className="flex justify-between">
                              <span className="text-neutral-500">M.E. CSE:</span>
                              <span className="font-semibold text-neutral-900 dark:text-neutral-200">
                                9.14
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-neutral-500">B.E. CSE:</span>
                              <span className="font-semibold text-neutral-900 dark:text-neutral-200">
                                8.66
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-neutral-500">Location:</span>
                              <span className="font-semibold text-neutral-900 dark:text-neutral-200">
                                TN, IN
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right Goal & Key Focus Column */}
                        <div className="col-span-7 space-y-3 text-left">
                          <div>
                            <h4 className="mb-1 text-[10px] font-bold tracking-wider text-neutral-900 uppercase sm:text-[11px] dark:text-white">
                              Goal
                            </h4>
                            <ul className="space-y-1 text-[10px] text-neutral-600 sm:text-[11px] dark:text-neutral-300">
                              <li className="flex items-start gap-1 leading-snug">
                                <span className="font-bold text-orange-500">•</span>
                                <span>
                                  Craft intuitive, accessible digital experiences.
                                </span>
                              </li>
                              <li className="flex items-start gap-1 leading-snug">
                                <span className="font-bold text-orange-500">•</span>
                                <span>
                                  Bridge thoughtful UI/UX with frontend code.
                                </span>
                              </li>
                            </ul>
                          </div>

                          <div className="border-t border-neutral-200 pt-2 dark:border-[#27272A]">
                            <h4 className="mb-1 text-[10px] font-bold tracking-wider text-neutral-900 uppercase sm:text-[11px] dark:text-white">
                              Key Focus
                            </h4>
                            <ul className="space-y-1 text-[10px] text-neutral-600 sm:text-[11px] dark:text-neutral-300">
                              <li className="flex items-start gap-1 leading-snug">
                                <span className="font-bold text-orange-500">•</span>
                                <span>Figma &amp; Adobe XD prototyping.</span>
                              </li>
                              <li className="flex items-start gap-1 leading-snug">
                                <span className="font-bold text-orange-500">•</span>
                                <span>Wireframing &amp; usability analysis.</span>
                              </li>
                              <li className="flex items-start gap-1 leading-snug">
                                <span className="font-bold text-orange-500">•</span>
                                <span>HTML5, CSS3, JavaScript &amp; Python.</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-neutral-200 pt-3 text-[10px] text-neutral-500 sm:text-xs dark:border-[#27272A] dark:text-neutral-400">
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Available for Opportunities
                      </span>
                      <span className="font-mono">Hover / Tap ↺</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Prompt */}
      <div className="relative mt-10 flex justify-center">
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-neutral-500 uppercase transition hover:text-neutral-900 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5]"
        >
          <span>Scroll to discover</span>
          <ArrowDown className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
