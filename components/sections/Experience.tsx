"use client";

import { motion } from "framer-motion";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { StickyNote } from "@/components/ui/StickyNote";
import { experiences } from "@/data/experience";
import { fadeUpItem, staggerContainer, viewportOnce } from "@/lib/motion";

export function Experience() {
  return (
    <SectionContainer
      id="experience"
      spacing="none"
      ariaLabelledBy="experience-heading"
      className="overflow-x-clip pt-[72px] pb-12 md:pt-24 md:pb-16"
    >
      <motion.div
        variants={staggerContainer}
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
            <motion.div key={item.id} variants={fadeUpItem} className="h-full">
              <StickyNote
                color={item.color}
                variant="card"
                tilt={item.tilt}
                className="flex h-full flex-col justify-between gap-3 p-5"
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
              </StickyNote>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </SectionContainer>
  );
}
