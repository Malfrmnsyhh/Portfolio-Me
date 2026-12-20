"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { noteTilt } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type StickyNoteColor = "yellow" | "blue" | "mint" | "pink" | "cream";
export type StickyNoteVariant = "tag" | "metric" | "card";
export type StickyNoteTilt = -3 | -2 | -1.5 | -1 | 0 | 1 | 1.5 | 2 | 3;

export interface StickyNoteProps {
  color?: StickyNoteColor;
  variant?: StickyNoteVariant;
  tilt?: StickyNoteTilt;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

const colorClasses: Record<StickyNoteColor, string> = {
  yellow: "bg-note-yellow text-ink-primary",
  blue: "bg-note-blue text-ink-primary",
  mint: "bg-note-mint text-ink-primary",
  pink: "bg-note-pink text-ink-primary",
  cream: "bg-note-cream text-ink-primary",
};

const variantClasses: Record<StickyNoteVariant, string> = {
  tag: "inline-flex items-center gap-1.5 rounded-[2px] border border-border-crisp px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] shadow-paper",
  metric:
    "flex flex-col justify-between gap-2 rounded-[2px] border-[1.5px] border-border-crisp p-5 shadow-paper tabular-nums",
  card: "rounded-[2px] border-[1.5px] border-border-crisp p-6 shadow-paper",
};

export function StickyNote({
  color = "yellow",
  variant = "card",
  tilt = 0,
  interactive = true,
  className,
  children,
}: StickyNoteProps) {
  const tiltProps = noteTilt(tilt);

  return (
    <motion.div
      initial={tiltProps.initial}
      whileHover={interactive ? tiltProps.whileHover : undefined}
      whileTap={interactive ? tiltProps.whileTap : undefined}
      className={cn(
        "relative will-change-transform",
        colorClasses[color],
        variantClasses[variant],
        className
      )}
    >
      {children}
    </motion.div>
  );
}
