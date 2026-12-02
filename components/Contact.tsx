"use client";

import React, { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { BrandSocialIcon } from "./BrandIcons";
import { MagneticWrapper, Reveal, SectionHeader } from "./MotionPrimitives";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      "",
      message.trim(),
    ].join("\n");
    return `mailto:${SITE_CONFIG.email}?subject=${mailSubject}&body=${encodeURIComponent(
      bodyLines
    )}`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatusMessage("Please fill in your name, email, and message.");
      return;
    }

    const href = buildMailtoHref();
    window.location.href = href;
    setStatusMessage("Opening your default email client with this message pre-filled.");
  };

  return (
    <section
      id="contact"
      className="relative border-b border-neutral-200/80 bg-neutral-50/70 py-20 sm:py-28 dark:border-[#27272A]/70 dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Get In Touch"
          title="HAVE AN IDEA? LET'S MAKE IT HAPPEN."
          description="I'm always excited to explore creative ideas, design meaningful experiences, and collaborate on interesting digital projects."
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Channels */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-8 dark:border-[#27272A] dark:bg-[#141417]">
              <div>
                <h3 className="mb-2 font-display text-lg font-bold tracking-tight text-neutral-900 sm:text-xl dark:text-white">
                  Contact Channels
                </h3>
                <p className="text-xs leading-relaxed text-neutral-600 sm:text-sm dark:text-neutral-400">
                  Have a project in mind, a question, or an opportunity to discuss?
                  Feel free to reach out via direct email, phone, or the form.
                </p>
              </div>

              <div className="space-y-3 border-t border-neutral-200/80 pt-4 dark:border-[#27272A]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-center gap-3.5 rounded-xl p-2.5 transition-colors hover:bg-neutral-50 sm:p-3 dark:hover:bg-neutral-900"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-orange-500 dark:border-[#27272A] dark:bg-neutral-900">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Direct Email
                    </p>
                    <p className="truncate text-xs font-semibold text-neutral-900 sm:text-sm dark:text-white">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="group flex items-center gap-3.5 rounded-xl p-2.5 transition-colors hover:bg-neutral-50 sm:p-3 dark:hover:bg-neutral-900"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-emerald-500 dark:border-[#27272A] dark:bg-neutral-900">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Voice / WhatsApp
                    </p>
                    <p className="truncate text-xs font-semibold text-neutral-900 sm:text-sm dark:text-white">
                      {SITE_CONFIG.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-2.5 sm:p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-orange-500 dark:border-[#27272A] dark:bg-neutral-900">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Location
                    </p>
                    <p className="truncate text-xs font-semibold text-neutral-900 sm:text-sm dark:text-white">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 pt-4 dark:border-[#27272A]">
                <MagneticWrapper>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-900 shadow-xs transition hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 sm:text-sm"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email Me
                  </a>
                </MagneticWrapper>

                {/* Social Logo Buttons */}
                <div className="flex items-center gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.url || "#contact"}
                      target={social.url ? "_blank" : undefined}
                      rel={social.url ? "noopener noreferrer" : undefined}
                      aria-label={social.label}
                      title={social.label}
                      className="rounded-full border border-neutral-200 bg-neutral-50 p-2.5 text-neutral-600 transition hover:border-orange-500/60 hover:text-orange-600 dark:border-[#27272A] dark:bg-neutral-900 dark:text-neutral-400 dark:hover:border-orange-500/60 dark:hover:text-orange-400"
                    >
                      <BrandSocialIcon id={social.id} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Mailto-Backed Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs sm:p-10 dark:border-[#27272A] dark:bg-[#141417]"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs font-medium text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-orange-500 focus:outline-none sm:px-4 sm:py-3 sm:text-sm dark:border-[#27272A] dark:bg-neutral-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs font-medium text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-orange-500 focus:outline-none sm:px-4 sm:py-3 sm:text-sm dark:border-[#27272A] dark:bg-neutral-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="UI/UX Design Collaboration or Project Inquiry"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs font-medium text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-orange-500 focus:outline-none sm:px-4 sm:py-3 sm:text-sm dark:border-[#27272A] dark:bg-neutral-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5 sm:space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your product, design challenge, or timeline..."
                  className="w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs font-medium text-neutral-900 transition-colors placeholder:text-neutral-400 focus:border-orange-500 focus:outline-none sm:px-4 sm:py-3 sm:text-sm dark:border-[#27272A] dark:bg-neutral-900 dark:text-white"
                />
              </div>

              {statusMessage && (
                <p
                  role="status"
                  className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-neutral-800 dark:text-[#E4E4E7]"
                >
                  {statusMessage}
                </p>
              )}

              <div>
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-neutral-900 px-7 py-3.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-neutral-800 active:scale-[0.99] dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
