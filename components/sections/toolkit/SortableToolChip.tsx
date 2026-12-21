"use client";

import type { CSSProperties } from "react";
import {
  defaultAnimateLayoutChanges,
  useSortable,
  type AnimateLayoutChanges,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useReducedMotion } from "framer-motion";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

const animateLayoutChanges: AnimateLayoutChanges = (args) =>
  defaultAnimateLayoutChanges({ ...args, wasDragging: true });

export interface SortableToolChipProps {
  id: string;
  label: string;
  categoryTitle: string;
}

export function SortableToolChip({
  id,
  label,
  categoryTitle,
}: SortableToolChipProps) {
  const prefersReducedMotion = useReducedMotion();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    animateLayoutChanges,
  });

  // Use CSS.Translate (x/y only) so variable-width chips never stretch via scaleX/scaleY
  const style: CSSProperties = {
    transform: CSS.Translate.toString(transform),
    transition: prefersReducedMotion
      ? undefined
      : (transition ?? "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)"),
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      aria-label={`Reorder ${label} in ${categoryTitle}`}
      className={cn(
        "group inline-flex min-h-10 max-w-full touch-manipulation items-center gap-1.5 rounded-[4px] border px-3 py-1.5 font-mono text-[13px] font-medium leading-snug select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp sm:min-h-9",
        isDragging
          ? "cursor-grabbing border-dashed border-ink-primary/45 bg-bg-paper/70 text-transparent"
          : "cursor-grab border-ink-secondary bg-bg-paper text-ink-primary transition-colors duration-150 hover:border-border-crisp hover:bg-note-yellow/45 active:cursor-grabbing"
      )}
    >
      <GripVertical
        size={12}
        strokeWidth={2}
        aria-hidden="true"
        className={cn(
          "shrink-0 transition-colors duration-150",
          isDragging
            ? "opacity-0"
            : "text-ink-muted group-hover:text-ink-primary"
        )}
      />
      <span className={cn(isDragging && "opacity-0")}>{label}</span>
    </li>
  );
}

export interface ToolChipOverlayProps {
  label: string;
}

export function ToolChipOverlay({ label }: ToolChipOverlayProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "inline-flex min-h-10 max-w-full cursor-grabbing items-center gap-1.5 rounded-[4px] border-[1.5px] border-border-crisp bg-note-yellow px-3 py-1.5 font-mono text-[13px] font-semibold leading-snug text-ink-primary shadow-[3px_3px_0px_#141414] select-none sm:min-h-9",
        !prefersReducedMotion && "-rotate-[1.5deg] scale-[1.03]"
      )}
    >
      <GripVertical
        size={12}
        strokeWidth={2.2}
        aria-hidden="true"
        className="shrink-0 text-ink-primary"
      />
      <span>{label}</span>
    </div>
  );
}
