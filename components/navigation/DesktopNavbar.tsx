"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useActiveSection } from "@/hooks/useActiveSection";
import {
  buttonHover,
  buttonTap,
  scrollSpring,
  tactileSpring,
} from "@/lib/motion";
import {
  DESKTOP_NAV_CTA,
  DESKTOP_NAV_TABS,
  LANDING_SECTION_IDS,
  scrollToLandingSection,
  type NavSectionId,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function DesktopNavbar() {
  const pathname = usePathname() ?? "/";
  const activeSection = useActiveSection(LANDING_SECTION_IDS);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, scrollSpring);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId
  ) => {
    if (pathname === "/") {
      const scrolled = scrollToLandingSection(sectionId);
      if (scrolled) {
        event.preventDefault();
      }
    }
  };

  const isContactActive = pathname === "/" && activeSection === "contact";

  return (
    <header className="sticky top-0 z-40 hidden h-14 w-full border-b-[1.5px] border-border-crisp bg-bg-chrome-bar md:block">
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-stretch justify-between pr-6">
        {/* Left: Flush Retro Browser Tabs */}
        <nav aria-label="Primary navigation" className="flex h-full items-stretch">
          <ul className="flex h-full items-stretch">
            {DESKTOP_NAV_TABS.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <li key={tab.id} className="flex h-full">
                  <Link
                    href={tab.href}
                    onClick={(event) => handleNavClick(event, tab.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative flex h-full min-h-11 items-center justify-center border-r border-border-crisp px-5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary select-none focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border-crisp",
                      !isActive && "hover:bg-bg-paper"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-retro-active-tab"
                        transition={tactileSpring}
                        aria-hidden="true"
                        className="absolute inset-0 bg-folder-yellow"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Retro Window Chrome Dots & Primary CTA */}
        <div className="flex items-center gap-4">
          <div
            aria-hidden="true"
            className="flex items-center gap-2"
          >
            <span className="h-3 w-3 rounded-full border border-border-crisp bg-chrome-red" />
            <span className="h-3 w-3 rounded-full border border-border-crisp bg-chrome-yellow" />
            <span className="h-3 w-3 rounded-full border border-border-crisp bg-chrome-green" />
          </div>

          <motion.div
            whileHover={buttonHover}
            whileTap={buttonTap}
            className="flex items-center"
          >
            <Link
              href={DESKTOP_NAV_CTA.href}
              onClick={(event) => handleNavClick(event, DESKTOP_NAV_CTA.id)}
              aria-current={isContactActive ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center justify-center rounded-[6px] border-[1.5px] border-border-crisp px-4 font-mono text-xs font-bold uppercase tracking-[0.06em] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp",
                isContactActive
                  ? "bg-folder-yellow text-ink-primary hover:bg-[#E5B625]"
                  : "bg-ink-primary text-bg-surface-card hover:bg-[#262626]"
              )}
            >
              {DESKTOP_NAV_CTA.label}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Retro Reading Progress Indicator (Desktop Only, Compositor scaleX) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
        className="pointer-events-none absolute inset-x-0 -bottom-[1.5px] h-[3px] origin-left bg-folder-yellow will-change-transform"
      />
    </header>
  );
}
