"use client";

import {
  useEffect,
  useId,
  useRef,
  type MouseEvent,
  type RefObject,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { buttonTap, tactileSpring } from "@/lib/motion";
import {
  ARCHIVE_ROUTE_LINKS,
  MOBILE_SHEET_ITEMS,
  type NavSectionId,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface MobileMenuSheetProps {
  isOpen: boolean;
  onClose: () => void;
  sheetId: string;
  activeSection: NavSectionId;
  pathname: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onNavigateSection: (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId
  ) => void;
}

export function MobileMenuSheet({
  isOpen,
  onClose,
  sheetId,
  activeSection,
  pathname,
  triggerRef,
  onNavigateSection,
}: MobileMenuSheetProps) {
  const headingId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    wasOpenRef.current = true;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeEl = document.activeElement as HTMLElement | null;

      if (!activeEl || !dialog.contains(activeEl)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && activeEl === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeEl === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopMedia = window.matchMedia("(min-width: 768px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopMedia.addEventListener("change", handleViewportChange);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopMedia.removeEventListener("change", handleViewportChange);
    };
  }, [isOpen, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dimmed Click-Outside Backdrop */}
          <motion.div
            key="mobile-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 overflow-hidden overscroll-contain bg-ink-primary/35 md:hidden"
          />

          {/* State B: Expanded Paper Menu Sheet (Anchored 12px Above Floating Pill) */}
          <div className="pointer-events-none fixed inset-x-0 bottom-[calc(88px+env(safe-area-inset-bottom))] z-50 flex justify-center px-5 md:hidden">
            <motion.div
              key="mobile-sheet-dialog"
              ref={dialogRef}
              id={sheetId}
              role="dialog"
              aria-modal="true"
              aria-labelledby={headingId}
              initial={{ opacity: 0, y: 18, scale: 0.96, rotate: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: -0.5 }}
              exit={{ opacity: 0, y: 14, scale: 0.97, rotate: 0 }}
              transition={tactileSpring}
              className="pointer-events-auto relative w-full max-w-[350px] will-change-transform"
            >
              {/* Top Yellow Washi-Tape Strip */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-24 -translate-x-1/2 -rotate-1 rounded-[2px] border border-border-crisp bg-note-yellow"
              />

              {/* Paper Sheet Body */}
              <div className="max-h-[calc(100svh-124px)] overflow-y-auto overscroll-contain rounded-[4px] border-[1.5px] border-border-crisp bg-bg-paper shadow-pill-nav">
                {/* Header */}
                <div className="flex items-center justify-between border-b-[1.5px] border-border-crisp bg-bg-chrome-bar px-4 py-1">
                  <h2
                    id={headingId}
                    className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-ink-secondary"
                  >
                    INDEX // NAVIGATION MENU
                  </h2>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="inline-flex min-h-11 cursor-pointer items-center gap-1 px-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-ink-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-crisp"
                  >
                    <span>ESC · CLOSE</span>
                    <X size={13} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>

                {/* 6 Numbered Section Rows (48px min height) */}
                <nav aria-label="Full navigation menu">
                  <ul>
                    {MOBILE_SHEET_ITEMS.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            onClick={(event) => onNavigateSection(event, item.id)}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "flex min-h-12 w-full items-center justify-between border-b border-border-subtle px-4 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border-crisp",
                              isActive
                                ? "bg-note-yellow/75"
                                : "hover:bg-bg-chrome-bar"
                            )}
                          >
                            <span className="flex items-center gap-2.5">
                              <span className="tabular-nums text-ink-secondary">
                                {item.index}
                              </span>
                              <span>{item.label}</span>
                            </span>

                            {isActive ? (
                              <span
                                aria-hidden="true"
                                className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-ink-primary"
                              />
                            ) : (
                              <ArrowRight
                                size={14}
                                strokeWidth={1.75}
                                aria-hidden="true"
                                className="text-ink-secondary"
                              />
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Direct Archive Route Shortcuts */}
                <div className="flex items-center gap-2 border-b border-border-subtle bg-bg-chrome-bar/70 px-4 py-2.5">
                  {ARCHIVE_ROUTE_LINKS.map((routeLink) => {
                    const isCurrentRoute = pathname.startsWith(routeLink.href);
                    return (
                      <Link
                        key={routeLink.href}
                        href={routeLink.href}
                        onClick={onClose}
                        aria-current={isCurrentRoute ? "page" : undefined}
                        className={cn(
                          "inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-[4px] border border-border-crisp px-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-crisp",
                          isCurrentRoute
                            ? "bg-note-blue"
                            : "bg-bg-surface-card hover:bg-note-cream"
                        )}
                      >
                        <span>{routeLink.label}</span>
                      </Link>
                    );
                  })}
                </div>

                {/* Primary CTA */}
                <div className="bg-bg-paper p-4">
                  <motion.div whileTap={buttonTap}>
                    <Link
                      href="/#contact"
                      onClick={(event) => onNavigateSection(event, "contact")}
                      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-border-crisp bg-ink-primary px-5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-bg-surface-card hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
                    >
                      <span>SEND A MESSAGE</span>
                      <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
