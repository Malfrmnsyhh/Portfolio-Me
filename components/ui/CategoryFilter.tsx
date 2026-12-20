"use client";

import { motion } from "framer-motion";
import { tactileSpring } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const categories = [
  { id: "all", label: "ALL PROJECTS" },
  { id: "web", label: "WEB & FULL-STACK" },
  { id: "ml", label: "MACHINE LEARNING" },
  { id: "desktop", label: "DESKTOP APPS" },
  { id: "design", label: "UI/UX DESIGN" },
] as const;

export interface CategoryFilterProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export function CategoryFilter({
  activeCategory,
  setActiveCategory,
}: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter projects by category"
      className="mb-10 flex flex-wrap items-center gap-2.5"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.id;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => setActiveCategory(category.id)}
            className={cn(
              "relative inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-border-crisp px-4 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp",
              !isActive && "bg-bg-surface-card hover:bg-bg-chrome-bar"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="projects-active-category"
                transition={tactileSpring}
                aria-hidden="true"
                className="absolute inset-0 rounded-[4px] bg-folder-yellow"
              />
            )}
            <span className="relative z-10">{category.label}</span>
          </button>
        );
      })}
    </div>
  );
}
