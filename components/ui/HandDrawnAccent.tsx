"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { svgDrawVariants, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type HandDrawnAccentVariant = "underline" | "circle";

export interface HandDrawnAccentProps {
  variant?: HandDrawnAccentVariant;
  color?: string;
  className?: string;
  children: ReactNode;
}

export function HandDrawnAccent({
  variant = "underline",
  color = "#F4C430",
  className,
  children,
}: HandDrawnAccentProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      <span className="relative z-10">{children}</span>

      {variant === "underline" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 220 14"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-1 left-0 z-0 h-[10px] w-full overflow-visible"
        >
          <motion.path
            d="M3 10.5C58 4.2 146 3.5 217 8.8"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            variants={svgDrawVariants}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={viewportOnce}
          />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 70"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 z-0 h-[calc(100%+12px)] w-[calc(100%+16px)] overflow-visible"
        >
          <motion.path
            d="M16 14C62 2 158 3 187 22C201 34 191 57 154 63C104 70 30 66 11 49C-2 37 7 18 32 10"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            variants={svgDrawVariants}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={viewportOnce}
          />
        </svg>
      )}
    </span>
  );
}
