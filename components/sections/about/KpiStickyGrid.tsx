"use client";

import { motion } from "framer-motion";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { StickyNote } from "@/components/ui/StickyNote";
import { ABOUT_PROFILE } from "@/data/profile";
import { fadeUpItem, staggerContainer, viewportOnce } from "@/lib/motion";

export function KpiStickyGrid() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      aria-label="Key engineering metrics"
      className="mt-10 grid grid-cols-2 gap-4 px-0.5 sm:gap-5 md:mt-14 lg:grid-cols-4 lg:gap-6"
    >
      {ABOUT_PROFILE.kpiMetrics.map((metric) => (
        <motion.div key={metric.id} variants={fadeUpItem} className="h-full">
          <StickyNote
            color={metric.color}
            variant="metric"
            tilt={metric.tilt}
            draggable
            className="h-full min-h-[124px] p-4 sm:min-h-[140px] sm:p-5"
          >
            <p className="font-display text-4xl leading-none tracking-[-0.02em] tabular-nums text-ink-primary sm:text-[44px] md:text-5xl">
              <CountUpNumber value={metric.value} />
            </p>
            <p className="font-sans text-[13px] font-medium leading-snug text-ink-primary sm:text-sm">
              {metric.caption}
            </p>
          </StickyNote>
        </motion.div>
      ))}
    </motion.div>
  );
}
