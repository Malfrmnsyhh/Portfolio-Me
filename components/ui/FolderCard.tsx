"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { folderPeekHover } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type FolderCardTheme = "dark" | "yellow";
export type FolderTabColor = "blue" | "dark" | "yellow";

export interface FolderCardProps {
  theme?: FolderCardTheme;
  tabLabel: string;
  tabColor?: FolderTabColor;
  secondaryTabLabel?: string;
  tabOffset?: "left" | "staggered";
  stacked?: boolean;
  interactive?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

const bodyThemeClasses: Record<FolderCardTheme, string> = {
  dark: "bg-folder-dark text-bg-surface-card",
  yellow: "bg-folder-yellow text-ink-primary",
};

/**
 * WCAG AA verified folder-tab foregrounds:
 * - folder-blue-tab (#3B82F6) + ink-primary (#141414) -> 5.14:1
 * - folder-yellow   (#F4C430) + ink-primary (#141414) -> 11.2:1
 * - folder-dark     (#18181B) + bg-surface-card (#FFFFFF) -> 17.7:1
 */
const tabColorClasses: Record<FolderTabColor, string> = {
  blue: "bg-folder-blue-tab text-ink-primary",
  yellow: "bg-folder-yellow text-ink-primary",
  dark: "bg-folder-dark text-bg-surface-card",
};

/**
 * Stacked Archive Folder-Tab Card.
 * Per DESIGN.md, archive folder cards remain strictly upright (0deg).
 */
export function FolderCard({
  theme = "dark",
  tabLabel,
  tabColor,
  secondaryTabLabel,
  tabOffset = "left",
  stacked = false,
  interactive = true,
  className,
  bodyClassName,
  children,
}: FolderCardProps) {
  const resolvedTabColor: FolderTabColor =
    tabColor ?? (theme === "dark" ? "blue" : "yellow");

  return (
    <motion.article
      whileHover={interactive ? folderPeekHover : undefined}
      className={cn(
        "group relative w-full will-change-transform",
        stacked && "-mt-3.5 md:-mt-5",
        className
      )}
    >
      {/* Top Archive Folder Tab Row */}
      <div
        className={cn(
          "flex items-end gap-1.5",
          tabOffset === "staggered" ? "pl-6 md:pl-44" : "pl-0"
        )}
      >
        <div
          className={cn(
            "relative z-10 -mb-[1.5px] inline-flex min-h-9 items-center rounded-t-[8px] border-[1.5px] border-b-0 border-border-crisp px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] transition-transform duration-150 group-hover:-translate-y-0.5",
            tabColorClasses[resolvedTabColor]
          )}
        >
          {tabLabel}
        </div>

        {secondaryTabLabel && (
          <div className="relative -mb-[1.5px] inline-flex min-h-8 items-center rounded-t-[8px] border-[1.5px] border-b-0 border-border-crisp bg-bg-chrome-bar px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-secondary">
            {secondaryTabLabel}
          </div>
        )}
      </div>

      {/* Main Folder Body */}
      <div
        className={cn(
          "relative rounded-[2px] rounded-tl-none border-[1.5px] border-border-crisp p-6 md:p-8",
          tabOffset === "staggered" && "rounded-tl-[2px]",
          bodyThemeClasses[theme],
          bodyClassName
        )}
      >
        {children}
      </div>
    </motion.article>
  );
}
