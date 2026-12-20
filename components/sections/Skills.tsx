"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Container,
  Layout,
  Network,
  Server,
  Wrench,
} from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { toolkitCategories, type ToolkitHeaderTone } from "@/data/toolkit";
import {
  chipFadeItem,
  chipPopHover,
  chipStaggerContainer,
  fadeUpItem,
  paperHover,
  retroPressTap,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

const HEADER_COLOR_CLASS: Record<ToolkitHeaderTone, string> = {
  blue: "bg-note-blue",
  yellow: "bg-note-yellow",
  mint: "bg-note-mint",
  cream: "bg-note-cream",
  chrome: "bg-bg-chrome-bar",
  pink: "bg-note-pink",
};

const CATEGORY_ICON_MAP: Record<string, typeof Layout> = {
  "frontend-mobile": Layout,
  "backend-api": Server,
  "ml-data-science": BrainCircuit,
  "devops-infra": Container,
  "networking-ipam": Network,
  "design-qa-workflow": Wrench,
};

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

        <p className="type-note-caption text-ink-secondary md:text-right">
          clean, battle-tested tools I reach for every day.
        </p>
      </motion.div>

      {/* 2x3 Desktop / 1-Col Mobile Editorial Index Card Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {toolkitCategories.map((category, idx) => {
          const Icon = CATEGORY_ICON_MAP[category.id] ?? Wrench;
          const cardIndex = String(idx + 1).padStart(2, "0");
          const itemCount = String(category.items.length).padStart(2, "0");
          const countLabel = `${cardIndex} / ${itemCount}`;

          return (
            <motion.article
              key={category.id}
              variants={fadeUpItem}
              whileHover={paperHover}
              className="flex h-full flex-col overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card will-change-transform"
            >
              {/* Pastel / Chrome Catalog Tab Header */}
              <div
                className={cn(
                  "flex items-center justify-between gap-3 border-b-[1.5px] border-border-crisp px-5 py-3",
                  HEADER_COLOR_CLASS[category.headerColor]
                )}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Icon
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 text-ink-primary"
                  />
                  <h3 className="truncate font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary">
                    {category.title}
                  </h3>
                </div>

                <span className="shrink-0 font-mono text-xs font-bold uppercase tracking-[0.06em] tabular-nums text-ink-primary">
                  {countLabel}
                </span>
              </div>

              {/* Scannable Tactile Stack Chips */}
              <motion.ul
                variants={chipStaggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="flex flex-wrap gap-2 p-5"
              >
                {category.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={chipFadeItem}
                    whileHover={chipPopHover}
                    whileTap={retroPressTap}
                    className="inline-flex min-h-[34px] max-w-full cursor-default items-center rounded-[4px] border border-ink-secondary bg-bg-paper px-3 py-1.5 font-mono text-[13px] font-medium leading-snug text-ink-primary select-none will-change-transform hover:bg-note-yellow/45"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.article>
          );
        })}
      </motion.div>
    </SectionContainer>
  );
}
