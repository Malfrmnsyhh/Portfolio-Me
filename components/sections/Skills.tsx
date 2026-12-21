"use client";

import { motion } from "framer-motion";
import { ToolkitKanbanCard } from "@/components/sections/toolkit/ToolkitKanbanCard";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { toolkitCategories } from "@/data/toolkit";
import { fadeUpItem, staggerContainer, viewportOnce } from "@/lib/motion";

export function Skills() {
  return (
    <SectionContainer
      id="skills"
      spacing="default"
      ariaLabelledBy="toolkit-heading"
      className="overflow-x-clip"
    >
      {/* Header Row */}
      <motion.div
        variants={fadeUpItem}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-10 flex flex-col items-start justify-between gap-3 md:mb-12 md:flex-row md:items-end"
      >
        <div className="flex flex-col gap-2">
          <span className="type-ui-mono-meta text-ink-secondary">
            04 // MY TOOLKIT · CATALOG INDEX
          </span>
          <h2 id="toolkit-heading" className="type-section-h1 text-ink-primary">
            MY TOOLKIT
          </h2>
        </div>

        <div className="flex flex-col items-start gap-1 md:items-end">
          <p className="type-note-caption text-ink-secondary md:text-right">
            clean, battle-tested tools I reach for every day.
          </p>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-ink-secondary">
            ↗ drag chips inside any card to reorder
          </span>
        </div>
      </motion.div>

      {/* 2x3 Desktop / 1-Col Mobile Interactive Intra-Card Kanban Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {toolkitCategories.map((category, idx) => (
          <ToolkitKanbanCard
            key={category.id}
            category={category}
            cardIndex={idx}
          />
        ))}
      </motion.div>
    </SectionContainer>
  );
}
