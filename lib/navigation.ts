export type NavSectionId =
  | "hero"
  | "about"
  | "projects"
  | "certificates"
  | "skills"
  | "contact";

export type MobilePillIcon = "home" | "work" | "about";

export interface DesktopNavTab {
  id: NavSectionId;
  label: string;
  href: string;
  matchPaths?: readonly string[];
}

export interface MobilePillItem {
  id: NavSectionId;
  label: string;
  href: string;
  icon: MobilePillIcon;
  matchPaths?: readonly string[];
}

export interface MobileSheetItem {
  id: NavSectionId;
  index: string;
  label: string;
  href: string;
  matchPaths?: readonly string[];
}

export interface ArchiveRouteLink {
  label: string;
  href: string;
}

export const LANDING_SECTION_IDS: readonly NavSectionId[] = [
  "hero",
  "about",
  "projects",
  "certificates",
  "skills",
  "contact",
] as const;

export const DESKTOP_NAV_TABS: readonly DesktopNavTab[] = [
  { id: "hero", label: "HOME", href: "/#hero" },
  { id: "about", label: "ABOUT", href: "/#about" },
  {
    id: "projects",
    label: "PROJECTS",
    href: "/#projects",
    matchPaths: ["/projects"],
  },
  {
    id: "certificates",
    label: "CERTIFICATES",
    href: "/#certificates",
    matchPaths: ["/certificate"],
  },
  { id: "skills", label: "SKILLS", href: "/#skills" },
] as const;

export const DESKTOP_NAV_CTA = {
  id: "contact" as const,
  label: "CONTACT",
  href: "/#contact",
};

export const MOBILE_PILL_ITEMS: readonly MobilePillItem[] = [
  { id: "hero", label: "HOME", href: "/#hero", icon: "home" },
  {
    id: "projects",
    label: "WORK",
    href: "/#projects",
    icon: "work",
    matchPaths: ["/projects"],
  },
  { id: "about", label: "ABOUT", href: "/#about", icon: "about" },
] as const;

export const MOBILE_SHEET_ITEMS: readonly MobileSheetItem[] = [
  { id: "hero", index: "01", label: "HOME", href: "/#hero" },
  { id: "about", index: "02", label: "ABOUT & KPI", href: "/#about" },
  {
    id: "projects",
    index: "03",
    label: "FEATURED WORKS",
    href: "/#projects",
    matchPaths: ["/projects"],
  },
  {
    id: "certificates",
    index: "04",
    label: "EXPERIENCE & CERTIFICATES",
    href: "/#certificates",
    matchPaths: ["/certificate"],
  },
  { id: "skills", index: "05", label: "MY TOOLKIT", href: "/#skills" },
  { id: "contact", index: "06", label: "LET'S TALK", href: "/#contact" },
] as const;

export const ARCHIVE_ROUTE_LINKS: readonly ArchiveRouteLink[] = [
  { label: "ALL PROJECTS", href: "/projects" },
  { label: "ALL CERTIFICATES", href: "/certificate" },
] as const;

export function getRouteSectionOverride(pathname: string): NavSectionId | null {
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/certificate")) return "certificates";
  return null;
}

export function scrollToLandingSection(sectionId: NavSectionId): boolean {
  if (typeof window === "undefined") return false;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const behavior: ScrollBehavior = prefersReducedMotion ? "auto" : "smooth";

  if (sectionId === "hero") {
    window.scrollTo({ top: 0, behavior });
    window.history.replaceState(null, "", "/");
    return true;
  }

  const target = document.getElementById(sectionId);
  if (!target) return false;

  target.scrollIntoView({ behavior, block: "start" });
  window.history.replaceState(null, "", `/#${sectionId}`);
  return true;
}
