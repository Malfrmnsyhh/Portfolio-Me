"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { noteTilt, stickerDrag } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type StickyNoteColor = "yellow" | "blue" | "mint" | "pink" | "cream";
export type StickyNoteVariant = "tag" | "metric" | "card";
export type StickyNoteTilt = -3 | -2 | -1.5 | -1 | 0 | 1 | 1.5 | 2 | 3;

export interface StickyNoteProps {
  color?: StickyNoteColor;
  variant?: StickyNoteVariant;
  tilt?: StickyNoteTilt;
  interactive?: boolean;
  draggable?: boolean;
  className?: string;
  children: ReactNode;
}

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia(FINE_POINTER_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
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

const DRAG_CONSTRAINTS = { top: -36, bottom: 36, left: -36, right: 36 } as const;

export function StickyNote({
  color = "yellow",
  variant = "card",
  tilt = 0,
  interactive = true,
  draggable = false,
  className,
  children,
}: StickyNoteProps) {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );

  const canDrag = draggable && isFinePointer && !prefersReducedMotion;
  const tiltProps = noteTilt(tilt);

  return (
    <motion.div
      initial={tiltProps.initial}
      whileHover={interactive ? tiltProps.whileHover : undefined}
      whileTap={interactive ? tiltProps.whileTap : undefined}
      drag={canDrag}
      dragSnapToOrigin={canDrag}
      dragElastic={canDrag ? 0.2 : undefined}
      dragConstraints={canDrag ? DRAG_CONSTRAINTS : undefined}
      dragTransition={
        canDrag ? { bounceStiffness: 380, bounceDamping: 22 } : undefined
      }
      whileDrag={
        canDrag
          ? {
              ...stickerDrag,
              boxShadow: "0 14px 28px rgba(20, 20, 20, 0.16)",
            }
          : undefined
      }
      className={cn(
        "relative will-change-transform",
        colorClasses[color],
        variantClasses[variant],
        canDrag && "cursor-grab select-none active:cursor-grabbing",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
