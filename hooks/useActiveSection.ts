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

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setObservedSection(visibleEntries[0].target.id as NavSectionId);
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    const handleScroll = () => {
      if (window.scrollY < 60) {
        setObservedSection("hero");
        return;
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;
      if (isAtBottom && ids.includes("contact")) {
        setObservedSection("contact");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname, sectionKey]);

  return getRouteSectionOverride(pathname) ?? observedSection;
}
