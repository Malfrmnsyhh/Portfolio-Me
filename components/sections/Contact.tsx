"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/ui/ContactForm";
import { PolaroidFrame } from "@/components/ui/PolaroidFrame";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { fadeUpItem, paperLiftSpring, viewportOnce } from "@/lib/motion";

interface SocialChannel {
  id: string;
  label: string;
  href: string;
  external: boolean;
  icon: ReactNode;
}

const SOCIAL_CHANNELS: readonly SocialChannel[] = [
  {
    id: "contact-github",
    label: "GITHUB",
    href: "https://github.com/Malfrmnsyhh",
    external: true,
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    id: "contact-linkedin",
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/akmal-firmansyah-912b34329",
    external: true,
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    id: "contact-email",
    label: "EMAIL",
    href: "mailto:akmalhard21@gmail.com",
    external: false,
    icon: <Mail size={15} strokeWidth={2} aria-hidden="true" />,
  },
  {
    id: "contact-instagram",
    label: "INSTAGRAM",
    href: "https://instagram.com/malfrmnsyy",
    external: true,
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
] as const;

function SmileyStickerSvg() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_3px_8px_rgba(20,20,20,0.08)]"
    >
      <circle
        cx="28"
        cy="28"
        r="26"
        fill="#F4C430"
        stroke="#141414"
        strokeWidth="2"
      />
      <circle cx="20" cy="22" r="2.6" fill="#141414" />
      <circle cx="36" cy="22" r="2.6" fill="#141414" />
      <path
        d="M17.5 32.5C20 38 23.8 40.5 28 40.5C32.2 40.5 36 38 38.5 32.5"
        stroke="#141414"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Contact() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <SectionContainer
      id="contact"
      spacing="default"
      ariaLabelledBy="contact-heading"
      className="overflow-x-clip"
    >
      {/* Top Smiley Sticker & Framed Display Title */}
      <motion.div
        variants={fadeUpItem}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-10 flex flex-col items-center gap-4 text-center"
      >
        <SmileyStickerSvg />
        <div className="inline-flex items-center rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card px-6 py-3 sm:px-8 sm:py-4">
          <h2 id="contact-heading" className="type-section-h1 text-ink-primary">
            LET&apos;S TALK
          </h2>
        </div>
      </motion.div>

      {/* Scrapbook Contact Stage: Flanking Accent Polaroids + Center Notepad */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        {/* Left Flanking Polaroid (Desktop xl+) */}
        <div className="hidden pt-8 xl:col-span-3 xl:block">
          <PolaroidFrame
            aspectRatio="4/3"
            tapeColor="blue"
            tilt={-3}
            placeholderLabel="WORKSPACE"
            placeholderSub="4:3 DESK SNAPSHOT"
            caption="surabaya desk setup"
          />
        </div>

        {/* Center Notepad Contact Card */}
        <motion.div
          variants={fadeUpItem}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto w-full max-w-2xl overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-note-cream shadow-paper xl:col-span-6"
        >
          {/* Notepad Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-border-crisp bg-note-yellow px-4 py-2.5 sm:px-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-ink-primary">
              NOTE // OPEN FOR INTERNSHIPS &amp; PROJECTS
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] tabular-nums text-ink-primary">
              UTC+7 · ID
            </span>
          </div>

          {/* Notepad Content */}
          <div className="flex flex-col items-center gap-5 p-5 text-center sm:p-8">
            <p className="type-lead-statement max-w-lg text-ink-primary">
              Have a full-stack product, ML problem, or engineering role in
              mind? Let&apos;s talk and build something dependable together.
            </p>

            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-ink-secondary">
              BASED IN SURABAYA, INDONESIA · FAST RESPONSE VIA EMAIL &amp;
              LINKEDIN
            </p>

            {/* Primary Toggle CTA (>= 48px) */}
            <Button
              variant={isFormOpen ? "outline" : "primary"}
              size="lg"
              aria-expanded={isFormOpen}
              aria-controls="contact-message-form"
              onClick={() => setIsFormOpen((prev) => !prev)}
              className="w-full sm:w-auto"
            >
              {isFormOpen ? (
                <>
                  <X size={15} strokeWidth={2} aria-hidden="true" />
                  <span>CLOSE MESSAGE FORM</span>
                </>
              ) : (
                <>
                  <span>SEND A MESSAGE</span>
                  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                </>
              )}
            </Button>

            {/* 4 Crisp Social Buttons (2x2 Mobile / 4-Col Desktop, >= 44px) */}
            <div className="grid w-full grid-cols-2 gap-2.5 pt-1 sm:grid-cols-4">
              {SOCIAL_CHANNELS.map((social) => (
                <a
                  key={social.id}
                  id={social.id}
                  href={social.href}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-border-crisp bg-bg-surface-card px-3 font-mono text-xs font-bold uppercase tracking-[0.05em] text-ink-primary hover:bg-folder-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>

            {/* Expandable Scrapbook Contact Form */}
            <AnimatePresence>
              {isFormOpen && (
                <motion.div
                  id="contact-message-form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={paperLiftSpring}
                  className="w-full pt-2"
                >
                  <ContactForm />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right Flanking Polaroid (Desktop xl+) */}
        <div className="hidden pt-12 xl:col-span-3 xl:block">
          <PolaroidFrame
            aspectRatio="4/3"
            tapeColor="mint"
            tilt={3}
            placeholderLabel="SHIPPING CODE"
            placeholderSub="4:3 BUILD LOG"
            caption="shipping late-night code"
          />
        </div>
      </div>

      {/* Compact Paired Polaroids Below Notepad on Mobile & Tablet (< xl) */}
      <div className="mx-auto mt-8 grid max-w-[350px] grid-cols-2 gap-4 sm:max-w-md xl:hidden">
        <PolaroidFrame
          aspectRatio="4/3"
          tapeColor="blue"
          tilt={-2}
          placeholderLabel="WORKSPACE"
          placeholderSub="DESK SETUP"
          caption="surabaya desk"
        />
        <PolaroidFrame
          aspectRatio="4/3"
          tapeColor="mint"
          tilt={2}
          placeholderLabel="SHIPPING CODE"
          placeholderSub="BUILD LOG"
          caption="late-night code"
        />
      </div>
    </SectionContainer>
  );
}
