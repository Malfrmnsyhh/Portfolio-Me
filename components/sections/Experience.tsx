"use client";

import { motion, type Variants } from "framer-motion";
import { SectionContainer } from "@/components/ui/SectionContainer";
import type { StickyNoteColor } from "@/components/ui/StickyNote";
import { experiences } from "@/data/experience";
import {
  fadeUpItem,
  retroPressSpring,
  stickerSpring,
  viewportOnce,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const CARD_TONE_CLASS: Record<StickyNoteColor, string> = {
  yellow: "bg-note-yellow text-ink-primary",
  blue: "bg-note-blue text-ink-primary",
  mint: "bg-note-mint text-ink-primary",
  pink: "bg-note-pink text-ink-primary",
  cream: "bg-note-cream text-ink-primary",
};

const deskStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export function Experience() {
  return (
    <SectionContainer
      id="experience"
      spacing="none"
      ariaLabelledBy="experience-heading"
      className="overflow-x-clip pt-[72px] pb-12 md:pt-24 md:pb-16"
    >
      <motion.div
        variants={deskStaggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-col gap-5"
      >
        <motion.div
          variants={fadeUpItem}
          className="flex flex-wrap items-center justify-between gap-2"
        >
          <h2
            id="experience-heading"
            className="type-ui-mono-meta text-ink-secondary"
          >
            03 // EXPERIENCE &amp; AFFILIATIONS
          </h2>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-secondary">
            SURABAYA, INDONESIA
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 px-0.5 md:grid-cols-3 md:gap-6">
          {experiences.map((item) => (
            <motion.article
              key={item.id}
              variants={{
                hidden: { opacity: 0, y: 22, scale: 0.96, rotate: item.tilt },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  rotate: item.tilt,
                  transition: stickerSpring,
                },
              }}
              whileHover={{
                rotate: 0,
                y: -4,
                boxShadow: "4px 4px 0px #141414",
                transition: retroPressSpring,
              }}
              whileTap={{
                rotate: 0,
                y: -1,
                boxShadow: "2px 2px 0px #141414",
                transition: retroPressSpring,
              }}
              className={cn(
                "flex h-full cursor-default flex-col justify-between gap-3 rounded-[2px] border-[1.5px] border-border-crisp p-5 shadow-paper will-change-transform",
                CARD_TONE_CLASS[item.color]
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-[2px] border border-border-crisp bg-bg-paper/90 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-ink-primary">
                  {item.badge}
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.05em] tabular-nums text-ink-primary">
                  {item.period}
                </span>
              </div>

              <div>
                <p className="font-display text-2xl uppercase leading-none tracking-[-0.02em] text-ink-primary md:text-[26px]">
                  {item.organization}
                </p>
                <p className="mt-1.5 font-mono text-xs font-bold uppercase tracking-[0.05em] text-ink-primary">
                  {item.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </SectionContainer>
  );
}
