"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Maximize2, X } from "lucide-react";
import { CERTIFICATES, CertificateItem } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="certificates"
      className="relative border-b border-neutral-200/80 bg-neutral-50/70 py-20 sm:py-28 dark:border-[#27272A]/70 dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Credentials"
          title="Verified Certificates"
          description="Certifications earned across UI/UX design tooling, modern JavaScript, cloud computing, and AI workflows."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATES.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.06}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all hover:border-orange-500/50 dark:border-[#27272A] dark:bg-[#141417]">
                {/* Crystal-clear, Uncropped Certificate Frame */}
                <button
                  type="button"
                  onClick={() => cert.assetPath && setSelectedCert(cert)}
                  aria-label={`View ${cert.title} certificate full size`}
                  className="relative aspect-[1.45/1] w-full cursor-pointer overflow-hidden border-b border-neutral-200 bg-white p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:border-[#27272A]"
                >
                  {cert.assetPath ? (
                    <Image
                      src={cert.assetPath}
                      alt={`${cert.title} certificate by ${cert.issuer}`}
                      fill
                      unoptimized
                      className="object-contain p-1.5"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-neutral-100 dark:bg-[#09090B]">
                      <Award className="h-8 w-8 text-orange-500" aria-hidden="true" />
                    </div>
                  )}
                  {cert.assetPath && (
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-neutral-800 shadow-xs transition group-hover:border-orange-500/60 group-hover:text-orange-600 dark:border-[#27272A] dark:bg-neutral-900/95 dark:text-neutral-200">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      View
                    </span>
                  )}
                </button>

                {/* Card Body */}
                <div className="flex flex-grow flex-col justify-between p-6">
                  <div>
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-orange-600 dark:text-orange-400">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{cert.issuer}</span>
                    </div>
                    <h3 className="font-display text-base leading-snug font-bold tracking-tight text-neutral-900 dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-neutral-500 dark:text-[#A1A1AA]">
                      {cert.category}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-neutral-200/80 pt-4 text-xs text-neutral-500 dark:border-[#27272A] dark:text-[#A1A1AA]">
                    <span>Completed</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && selectedCert.assetPath && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-neutral-200 bg-white p-4 shadow-2xl sm:p-6 dark:border-[#27272A] dark:bg-[#141417]"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h3
                    id="cert-modal-title"
                    className="font-display text-lg font-bold text-neutral-900 sm:text-xl dark:text-[#F5F5F5]"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs font-medium text-orange-600 sm:text-sm dark:text-orange-400">
                    {selectedCert.issuer}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900 transition hover:border-orange-500 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F5F5F5]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-[#27272A]">
                <Image
                  src={selectedCert.assetPath}
                  alt={`${selectedCert.title} certificate by ${selectedCert.issuer}`}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
