"use client";

import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroPolaroid } from "@/components/sections/hero/HeroPolaroid";
import { Button } from "@/components/ui/Button";
import { HandDrawnAccent } from "@/components/ui/HandDrawnAccent";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { StickyNote } from "@/components/ui/StickyNote";
import { HERO_PROFILE } from "@/data/profile";
import { fadeUpItem, staggerContainer } from "@/lib/motion";
import { scrollToLandingSection, type NavSectionId } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function Hero() {
  const handleSectionJump = (
    event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    sectionId: NavSectionId
  ) => {
    const scrolled = scrollToLandingSection(sectionId);
    if (scrolled) {
      event.preventDefault();
    }
  };

  return (
    <SectionContainer
      id="hero"
      spacing="hero"
      ariaLabelledBy="hero-heading"
      className="overflow-x-clip"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column (7 Cols Desktop): Editorial Title, Floating Tags & CTAs */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-6 lg:col-span-7"
        >
          {/* Availability Washi-Tape Status Badge */}
          <motion.div variants={fadeUpItem}>
            <StickyNote
              color="mint"
              variant="tag"
              tilt={-1.5}
              interactive={false}
              className="gap-2"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full border border-border-crisp bg-chrome-green"
              />
              <span>{HERO_PROFILE.availabilityLabel}</span>
            </StickyNote>
          </motion.div>

          {/* Framed Display Hero Box + Organic Floating Sticky Tags */}
          <motion.div variants={fadeUpItem} className="w-full sm:w-auto sm:pb-5 sm:pr-12">
            <div className="relative inline-block max-w-full">
              <div className="inline-flex items-center rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card px-6 py-4 sm:px-9 sm:py-5 md:px-11 md:py-6">
                <h1
                  id="hero-heading"
                  className="type-display-hero text-ink-primary"
                >
                  {HERO_PROFILE.displayName}
                </h1>
              </div>

              {/* Organic Floating Tags: Wrapped cleanly on <sm (390px), organically pinned around frame on sm+ */}
              <div className="mt-3.5 flex flex-wrap gap-2 sm:mt-0">
                {HERO_PROFILE.floatingTags.map((tag) => (
                  <div
                    key={tag.id}
                    className={cn("sm:absolute sm:z-10", tag.positionClass)}
                  >
                    <StickyNote
                      color={tag.color}
                      variant="tag"
                      tilt={tag.tilt}
                      draggable
                      className="whitespace-nowrap text-[11px] sm:text-xs"
                    >
                      {tag.label}
                    </StickyNote>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Lead Statement & Personal Handwritten Note */}
          <motion.div variants={fadeUpItem} className="flex flex-col gap-2.5">
            <p className="type-lead-statement max-w-xl text-ink-primary">
              I build full-stack web systems and practical ML models that{" "}
              <HandDrawnAccent variant="underline">
                stay out of your way.
              </HandDrawnAccent>
            </p>
            <p className="type-note-caption max-w-lg text-ink-secondary">
              {HERO_PROFILE.handwrittenSubtitle}
            </p>
          </motion.div>

          {/* Primary & Outline Tactile CTAs (>= 48px) */}
          <motion.div
            variants={fadeUpItem}
            className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button
              variant="primary"
              size="lg"
              href={HERO_PROFILE.primaryCta.href}
              onClick={(event) =>
                handleSectionJump(event, HERO_PROFILE.primaryCta.sectionId)
              }
              className="w-full sm:w-auto"
            >
              <span>{HERO_PROFILE.primaryCta.label}</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              href={HERO_PROFILE.secondaryCta.href}
              onClick={(event) =>
                handleSectionJump(event, HERO_PROFILE.secondaryCta.sectionId)
              }
              className="w-full sm:w-auto"
            >
              <span>{HERO_PROFILE.secondaryCta.label}</span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Column (5 Cols Desktop): 4:5 Polaroid Portrait */}
        <div className="flex justify-center pt-2 lg:col-span-5 lg:justify-end lg:pt-0">
          <HeroPolaroid />
        </div>
      </div>
    </SectionContainer>
  );
}
