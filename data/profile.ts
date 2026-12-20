import type { SkillPillColor } from "@/components/ui/SkillPill";
import type {
  StickyNoteColor,
  StickyNoteTilt,
} from "@/components/ui/StickyNote";
import type { NavSectionId } from "@/lib/navigation";

export interface HeroFloatingTag {
  id: string;
  label: string;
  color: StickyNoteColor;
  tilt: StickyNoteTilt;
  positionClass: string;
}

export interface QuickProfileRow {
  label: string;
  value: string;
}

export interface AboutSkillPillItem {
  label: string;
  color: SkillPillColor;
}

export interface KpiMetricItem {
  id: string;
  value: string;
  caption: string;
  color: StickyNoteColor;
  tilt: StickyNoteTilt;
}

export const HERO_PROFILE = {
  availabilityLabel: "AVAILABLE FOR INTERNSHIPS & PROJECTS",
  displayName: "AKMAL",
  leadStatement:
    "I build full-stack web systems and practical ML models that stay out of your way.",
  handwrittenSubtitle:
    "Muhammad Akmal Firmansyah — from enterprise data centers to neural networks, built to ship.",
  floatingTags: [
    {
      id: "full-stack",
      label: "FULL-STACK DEV",
      color: "yellow",
      tilt: 2,
      positionClass: "sm:-top-4 sm:-right-8 lg:-right-12",
    },
    {
      id: "ml-ds",
      label: "ML & DATA SCIENCE",
      color: "blue",
      tilt: -2,
      positionClass: "sm:-bottom-4 sm:-right-10 lg:-right-16",
    },
    {
      id: "location",
      label: "SURABAYA, ID",
      color: "pink",
      tilt: -2,
      positionClass: "sm:-bottom-5 sm:left-4",
    },
  ] as readonly HeroFloatingTag[],
  primaryCta: {
    label: "VIEW PROJECTS",
    href: "/#projects",
    sectionId: "projects" as NavSectionId,
  },
  secondaryCta: {
    label: "CONTACT ME",
    href: "/#contact",
    sectionId: "contact" as NavSectionId,
  },
  portrait: {
    src: "/photo1.jpeg",
    alt: "Portrait of Muhammad Akmal Firmansyah",
    caption: "Muhammad Akmal — Surabaya, ID",
    sticker: "@malfrmnsyhh",
  },
} as const;

export const ABOUT_PROFILE = {
  sectionMeta: "01 // BACKGROUND",
  heading: "ABOUT",
  marginNote: "Turning practical problems into clean, shippable software.",
  quickProfileHeader: {
    title: "QUICK PROFILE",
    code: "ID-01",
  },
  quickProfileCompact:
    'Surabaya, ID · UPN "Veteran" Jatim · Full-Stack & Applied ML',
  quickProfileRows: [
    { label: "LOCATION", value: "Surabaya, ID" },
    { label: "CAMPUS", value: 'UPN "Veteran" Jatim' },
    { label: "FOCUS", value: "Full-Stack & Applied ML" },
  ] as readonly QuickProfileRow[],
  storyTabLabel: "WHAT'S UP · SHORT STORY",
  handwrittenNarrative:
    "I learn best by shipping real software — starting from digitalizing my family's traditional herbal medicine (jamu) business to building enterprise data-center systems and applied machine learning.",
  supportingParagraph:
    "I work end-to-end across React/Next.js, Expo mobile, Laravel, and NestJS backends, paired with Python ML pipelines in Scikit-learn and PyTorch. I care less about chasing trendy buzzwords and more about whether the system stays fast, well-tested, and useful to the people operating it every day.",
  skillPills: [
    { label: "Full-Stack Web", color: "amber" },
    { label: "Mobile / Expo", color: "green" },
    { label: "ML & Data Science", color: "pink" },
    { label: "API & DevOps", color: "blue" },
  ] as readonly AboutSkillPillItem[],
  kpiMetrics: [
    {
      id: "projects-shipped",
      value: "10+",
      caption: "Production & Academic Projects Shipped",
      color: "blue",
      tilt: -1.5,
    },
    {
      id: "daydone-tests",
      value: "642",
      caption: "Passing Tests on DayDone Monorepo",
      color: "yellow",
      tilt: 1.5,
    },
    {
      id: "phpunit-scenarios",
      value: "170",
      caption: "PHPUnit Scenarios on Enterprise ERP",
      color: "mint",
      tilt: -2,
    },
    {
      id: "experience-years",
      value: "2+ YRS",
      caption: "Full-Stack & Applied ML Experience",
      color: "pink",
      tilt: 1.5,
    },
  ] as readonly KpiMetricItem[],
} as const;
