"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  getRouteSectionOverride,
  LANDING_SECTION_IDS,
  type NavSectionId,
} from "@/lib/navigation";

export function useActiveSection(
  sectionIds: readonly string[] = LANDING_SECTION_IDS
): NavSectionId {
  const pathname = usePathname() ?? "/";
  const [observedSection, setObservedSection] = useState<NavSectionId>("hero");
  const sectionKey = sectionIds.join(",");

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = sectionKey.split(",").filter(Boolean);
    if (ids.length === 0) return;

    let rafId: number | null = null;

    const computeActiveSection = () => {
      rafId = null;

      if (window.scrollY < 60) {
        setObservedSection("hero");
        return;
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (isAtBottom && ids.includes("contact")) {
        setObservedSection("contact");
        return;
      }

      // Focal reading line (~35% down viewport, capped at 240px) works reliably
      // regardless of section height (including tall mobile sections like #projects).
      const focalY = Math.min(window.innerHeight * 0.35, 240);
      let current: NavSectionId = ids[0] as NavSectionId;

      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;

        const rect = element.getBoundingClientRect();
        if (rect.top <= focalY) {
          current = id as NavSectionId;
        } else {
          break;
        }
      }

      setObservedSection(current);
    };

    const scheduleCompute = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeActiveSection);
    };

    // Initial sync after mount/layout
    scheduleCompute();

    window.addEventListener("scroll", scheduleCompute, { passive: true });
    window.addEventListener("resize", scheduleCompute, { passive: true });
    window.addEventListener("hashchange", scheduleCompute);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleCompute);
      window.removeEventListener("resize", scheduleCompute);
      window.removeEventListener("hashchange", scheduleCompute);
    };
  }, [pathname, sectionKey]);

  return getRouteSectionOverride(pathname) ?? observedSection;
}
