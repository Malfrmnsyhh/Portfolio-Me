"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { noteTilt } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type PolaroidAspectRatio = "4/5" | "4/3" | "1/1";
export type PolaroidTapeColor = "yellow" | "blue" | "mint" | "pink" | "none";

export interface PolaroidFrameProps {
  src?: string;
  alt?: string;
  caption?: string;
  sticker?: string;
  aspectRatio?: PolaroidAspectRatio;
  tapeColor?: PolaroidTapeColor;
  tilt?: number;
  interactive?: boolean;
  placeholderLabel?: string;
  placeholderSub?: string;
  sizes?: string;
  priority?: boolean;
  imageClassName?: string;
  className?: string;
}

const aspectClasses: Record<PolaroidAspectRatio, string> = {
  "4/5": "aspect-[4/5]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
};

const tapeClasses: Record<Exclude<PolaroidTapeColor, "none">, string> = {
  yellow: "bg-note-yellow",
  blue: "bg-note-blue",
  mint: "bg-note-mint",
  pink: "bg-note-pink",
};

export function PolaroidFrame({
  src,
  alt = "Editorial portrait",
  caption,
  sticker,
  aspectRatio = "4/5",
  tapeColor = "yellow",
  tilt = -3,
  interactive = true,
  placeholderLabel = "PORTRAIT 4:5",
  placeholderSub = "DROP LATEST PHOTO",
  sizes = "(max-width: 768px) 260px, 360px",
  priority = false,
  imageClassName = "object-cover object-top",
  className,
}: PolaroidFrameProps) {
  const tiltProps = noteTilt(tilt);

  return (
    <motion.figure
      initial={tiltProps.initial}
      whileHover={interactive ? tiltProps.whileHover : undefined}
      whileTap={interactive ? tiltProps.whileTap : undefined}
      className={cn(
        "group relative w-full rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card p-3 pb-5 shadow-paper will-change-transform",
        className
      )}
    >
      {/* Translucent Washi-Tape Strip */}
      {tapeColor !== "none" && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] border border-border-crisp/80 opacity-95 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:-rotate-1",
            tapeClasses[tapeColor]
          )}
        />
      )}

      {/* Photo Frame Well */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-none border border-border-crisp bg-bg-placeholder",
          aspectClasses[aspectRatio]
        )}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            sizes={sizes}
            className={imageClassName}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 border border-dashed border-ink-secondary/40 p-4 text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-ink-primary">
              {placeholderLabel}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-secondary">
              {placeholderSub}
            </span>
          </div>
        )}
      </div>

      {/* Thick Polaroid Bottom Chin */}
      {(caption || sticker) && (
        <figcaption className="mt-3 flex min-h-7 items-center justify-between gap-2">
          {caption && (
            <span className="type-note-caption text-ink-primary">
              {caption}
            </span>
          )}
          {sticker && (
            <span className="shrink-0 rounded-[2px] border border-border-crisp bg-note-cream px-2 py-0.5 font-mono text-[11px] font-semibold tracking-[0.04em] text-ink-primary">
              {sticker}
            </span>
          )}
        </figcaption>
      )}
    </motion.figure>
  );
}
