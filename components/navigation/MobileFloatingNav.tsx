"use client";

import { useCallback, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { FileText, Folder, Home, Menu, X } from "lucide-react";
import { MobileMenuSheet } from "@/components/navigation/MobileMenuSheet";
import { useActiveSection } from "@/hooks/useActiveSection";
import { buttonTap, tactileSpring } from "@/lib/motion";
import {
  LANDING_SECTION_IDS,
  MOBILE_PILL_ITEMS,
  scrollToLandingSection,
  type MobilePillIcon,
  type NavSectionId,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

const PILL_ICON_MAP: Record<MobilePillIcon, typeof Home> = {
  home: Home,
  work: Folder,
  about: FileText,
};

export const MOBILE_MENU_SHEET_ID = "mobile-paper-menu-sheet";

export function MobileFloatingNav() {
  const pathname = usePathname() ?? "/";
  const activeSection = useActiveSection(LANDING_SECTION_IDS);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleNavClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, sectionId: NavSectionId) => {
      setIsMenuOpen(false);
      if (pathname === "/") {
        const scrolled = scrollToLandingSection(sectionId);
        if (scrolled) {
          event.preventDefault();
        }
      }
    },
    [pathname]
  );

  return (
    <>
      <MobileMenuSheet
        isOpen={isMenuOpen}
        onClose={closeMenu}
        sheetId={MOBILE_MENU_SHEET_ID}
        activeSection={activeSection}
        pathname={pathname}
        triggerRef={menuTriggerRef}
        onNavigateSection={handleNavClick}
      />

      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-5 pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="pointer-events-auto relative w-full max-w-[350px]">
        {/* Decorative Floating Paper Slips Behind Capsule (DESIGN.md Paper-Stack Signature) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 left-2 h-11 w-[47%] -rotate-[2.2deg] rounded-[2px] border border-border-crisp bg-note-yellow shadow-paper"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1.5 right-2 h-11 w-[48%] rotate-[1.8deg] rounded-[2px] border border-border-crisp bg-note-blue shadow-paper"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-1.5 right-[72px] h-2.5 w-9 -rotate-3 rounded-[1px] border border-border-crisp bg-note-mint"
        />

        {/* State A: Main Floating Pill Capsule (rounded-full exception) */}
        <nav
          aria-label="Mobile navigation"
          className="relative z-10 flex h-[60px] w-full items-center justify-between gap-1 rounded-full border-[1.5px] border-border-crisp bg-bg-chrome-bar px-1.5 shadow-pill-nav"
        >
          {MOBILE_PILL_ITEMS.map((item) => {
            const Icon = PILL_ICON_MAP[item.icon];
            const isActive = activeSection === item.id;

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative flex min-h-[46px] min-w-[46px] flex-1 items-center justify-center gap-1.5 rounded-full px-2 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-ink-primary select-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-crisp",
                  !isActive && "hover:bg-bg-paper/80"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-pill-active"
                    transition={tactileSpring}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-border-crisp bg-folder-yellow"
                  />
                )}
                <Icon
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="relative z-10 shrink-0"
                />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}

          {/* 4th Thumb Target: Solid MENU / CLOSE Toggle */}
          <motion.button
            ref={menuTriggerRef}
            type="button"
            whileTap={buttonTap}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_SHEET_ID}
            aria-haspopup="dialog"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[46px] min-w-[78px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border-crisp bg-ink-primary px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-bg-surface-card select-none hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
          >
            {isMenuOpen ? (
              <X size={15} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={15} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>{isMenuOpen ? "CLOSE" : "MENU"}</span>
          </motion.button>
        </nav>
      </div>
    </div>
    </>
  );
}
