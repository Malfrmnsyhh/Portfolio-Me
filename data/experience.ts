import type { StickyNoteColor, StickyNoteTilt } from "@/components/ui/StickyNote";

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  color: StickyNoteColor;
  tilt: StickyNoteTilt;
  badge: string;
}

export const experiences: readonly ExperienceItem[] = [
  {
    id: "exp-pt-pal",
    organization: "PT PAL INDONESIA",
    role: "ML & DATA SCIENCE INTERN",
    period: "2026",
    location: "Surabaya, ID",
    color: "blue",
    tilt: -1,
    badge: "INTERNSHIP",
  },
  {
    id: "exp-jtv",
    organization: "JTV — JAWA POS GROUP",
    role: "FULL-STACK DEVELOPER INTERN",
    period: "2026",
    location: "Surabaya, ID",
    color: "yellow",
    tilt: 1,
    badge: "INTERNSHIP",
  },
  {
    id: "exp-upn-jatim",
    organization: 'UPN "VETERAN" JATIM',
    role: "INFORMATICS · GPA 3.71 / 4.00",
    period: "2024 – PRESENT",
    location: "Surabaya, ID",
    color: "mint",
    tilt: -1,
    badge: "EDUCATION",
  },
] as const;
