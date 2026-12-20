"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { buttonHover, buttonTap } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type SkillPillColor = "amber" | "green" | "pink" | "blue";

export interface SkillPillProps {
  color?: SkillPillColor;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * WCAG AA verified foreground/background pairings from DESIGN.md & FigCraft audit:
 * - pill-amber (#F2C94C) + ink-primary (#141414) -> 11.9:1
 * - pill-green (#27AE60) + ink-primary (#141414) -> 6.95:1
 * - pill-pink  (#EB5792) + ink-primary (#141414) -> 5.40:1
 * - pill-blue  (#2F6FED) + bg-surface-card (#FFFFFF) -> 4.66:1
 */
const pillColorClasses: Record<SkillPillColor, string> = {
  amber: "bg-pill-amber text-ink-primary",
  green: "bg-pill-green text-ink-primary",
  pink: "bg-pill-pink text-ink-primary",
  blue: "bg-pill-blue text-bg-surface-card",
};

export function SkillPill({
  color = "amber",
  interactive = true,
  className,
  children,
}: SkillPillProps) {
  return (
    <motion.span
      whileHover={interactive ? buttonHover : undefined}
      whileTap={interactive ? buttonTap : undefined}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[4px] border-[1.5px] border-border-crisp px-3.5 py-2 font-sans text-sm font-bold leading-none select-none",
        pillColorClasses[color],
        className
      )}
    >
      {children}
    </motion.span>
  );
}
