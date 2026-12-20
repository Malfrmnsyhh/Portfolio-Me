import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionElement = "section" | "div" | "header" | "footer";
type SectionSpacing = "none" | "compact" | "default" | "hero";

export interface SectionContainerProps {
  id?: string;
  as?: SectionElement;
  spacing?: SectionSpacing;
  ruled?: boolean;
  className?: string;
  innerClassName?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  children: ReactNode;
}

const spacingClasses: Record<SectionSpacing, string> = {
  none: "py-0",
  compact: "py-12 md:py-16",
  default: "py-[72px] md:py-24 lg:py-28",
  hero: "pt-8 pb-[72px] md:pt-14 md:pb-24",
};

/**
 * Standardizes the DESIGN.md responsive container geometry:
 * - Mobile (390px): 20px side padding -> 350px active width, 72px nominal section rhythm
 * - Desktop (1440px): 120px side margins -> 1200px max content container, 96px-128px section rhythm
 */
export function SectionContainer({
  id,
  as: Component = "section",
  spacing = "default",
  ruled = false,
  className,
  innerClassName,
  ariaLabel,
  ariaLabelledBy,
  children,
}: SectionContainerProps) {
  return (
    <Component
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "relative w-full",
        spacingClasses[spacing],
        ruled && "bg-notebook-paper",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-[1440px] px-5 md:px-10 lg:px-16 xl:px-[120px]",
          innerClassName
        )}
      >
        {children}
      </div>
    </Component>
  );
}
