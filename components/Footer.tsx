"use client";

import React from "react";
import { ArrowUp, MapPin } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { BrandSocialIcon } from "./BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-neutral-200/80 bg-white pt-16 pb-12 transition-colors duration-300 dark:border-[#27272A] dark:bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 border-b border-neutral-200/80 pb-10 md:flex-row dark:border-[#27272A]">
          <div className="space-y-2 text-center md:text-left">
            <a
              href="#home"
              className="font-display text-lg font-bold tracking-tight text-neutral-900 dark:text-[#F5F5F5]"
            >
              {SITE_CONFIG.brandLogo}
            </a>
            <p className="max-w-sm text-xs text-neutral-500 dark:text-[#A1A1AA]">
              {SITE_CONFIG.footerTagline}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-neutral-600 dark:text-[#A1A1AA]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="transition-colors hover:text-neutral-900 dark:hover:text-[#F5F5F5]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.url || "#contact"}
                target={social.url ? "_blank" : undefined}
                rel={social.url ? "noopener noreferrer" : undefined}
                aria-label={social.label}
                title={social.label}
                className="rounded-full border border-neutral-200 bg-neutral-50 p-2 text-neutral-600 transition hover:border-orange-500/60 hover:text-orange-600 dark:border-[#27272A] dark:bg-[#111114] dark:text-[#A1A1AA] dark:hover:border-orange-500/60 dark:hover:text-orange-400"
              >
                <BrandSocialIcon id={social.id} className="h-4 w-4" />
              </a>
            ))}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email Mohamed Meera Sahib A"
              title="Email"
              className="rounded-full border border-neutral-200 bg-neutral-50 p-2 text-neutral-600 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-[#27272A] dark:bg-[#111114] dark:text-[#A1A1AA] dark:hover:border-emerald-500/60 dark:hover:text-emerald-400"
            >
              <BrandSocialIcon id="mail" className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="cursor-pointer rounded-full bg-neutral-900 p-2 text-white transition hover:bg-neutral-800 dark:bg-[#F5F5F5] dark:text-[#09090B] dark:hover:bg-[#E4E4E7]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-neutral-500 sm:flex-row dark:text-[#A1A1AA]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.fullName}. Built with Next.js,
            Tailwind CSS &amp; Framer Motion.
          </p>
          <span className="inline-flex items-center gap-1.5 text-neutral-500 dark:text-[#A1A1AA]">
            <MapPin className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
            {SITE_CONFIG.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
