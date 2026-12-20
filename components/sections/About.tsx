"use client";

import { motion } from "framer-motion";
import { KpiStickyGrid } from "@/components/sections/about/KpiStickyGrid";
import { HandDrawnAccent } from "@/components/ui/HandDrawnAccent";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { SkillPill } from "@/components/ui/SkillPill";
import { ABOUT_PROFILE } from "@/data/profile";
import { fadeUpItem, staggerContainer, viewportOnce } from "@/lib/motion";

export function About() {
  return (
    <SectionContainer
      id="about"
      spacing="default"
      ariaLabelledBy="about-heading"
      className="overflow-x-clip"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
      >
        {/* Left Column (4 Cols Desktop): Section Heading & Quick-Profile Index Card */}
        <motion.div
          variants={fadeUpItem}
          className="flex flex-col gap-5 lg:col-span-4"
        >
          <div className="flex flex-col gap-2">
            <span className="type-ui-mono-meta text-ink-secondary">
              {ABOUT_PROFILE.sectionMeta}
            </span>
            <h2
              id="about-heading"
              className="type-section-h1 text-ink-primary"
            >
              {ABOUT_PROFILE.heading}
            </h2>
            <p className="type-note-caption text-ink-secondary">
              {ABOUT_PROFILE.marginNote}
            </p>
          </div>

          {/* Quick-Profile Index Card */}
          <div className="overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card">
            <div className="flex items-center justify-between border-b-[1.5px] border-border-crisp bg-bg-chrome-bar px-4 py-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary">
                {ABOUT_PROFILE.quickProfileHeader.title}
              </span>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] tabular-nums text-ink-secondary">
                {ABOUT_PROFILE.quickProfileHeader.code}
              </span>
            </div>

            <dl className="divide-y divide-border-subtle">
              {ABOUT_PROFILE.quickProfileRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-3 px-4 py-2.5"
                >
                  <dt className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-secondary">
                    {row.label}
                  </dt>
                  <dd className="text-right font-sans text-sm font-semibold text-ink-primary">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>

        {/* Right Column (8 Cols Desktop): Editorial Story Card & 4 Solid Skill Pills */}
        <motion.div
          variants={fadeUpItem}
          className="flex flex-col gap-5 lg:col-span-8"
        >
          <div className="rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card p-6 md:p-8">
            <span className="inline-flex items-center rounded-[2px] border border-border-crisp bg-note-cream px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary">
              {ABOUT_PROFILE.storyTabLabel}
            </span>

            <p className="type-note-large mt-5 text-ink-primary">
              I learn best by{" "}
              <HandDrawnAccent variant="underline">
                shipping real software
              </HandDrawnAccent>{" "}
              — starting from digitalizing my family&apos;s traditional herbal
              medicine (jamu) business to building enterprise data-center
              systems and applied machine learning.
            </p>

            <p className="type-body-regular mt-4 text-ink-secondary">
              {ABOUT_PROFILE.supportingParagraph}
            </p>
          </div>

          {/* 4 Solid Discipline Skill Pills (2x2 Grid on Mobile, Inline Row on sm+) */}
          <div
            aria-label="Core engineering disciplines"
            className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
          >
            {ABOUT_PROFILE.skillPills.map((pill) => (
              <SkillPill
                key={pill.label}
                color={pill.color}
                className="justify-center sm:justify-start"
              >
                {pill.label}
              </SkillPill>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom KPI Strip: 4 Tilted Pastel Sticky-Note Metric Cards */}
      <KpiStickyGrid />
    </SectionContainer>
  );
}
