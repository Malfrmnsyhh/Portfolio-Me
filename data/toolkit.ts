import type { StickyNoteColor } from "@/components/ui/StickyNote";

export interface ToolkitCategory {
  id: string;
  index: string;
  title: string;
  headerColor: Exclude<StickyNoteColor, "cream">;
  items: readonly string[];
}

export const toolkitCategories: readonly ToolkitCategory[] = [
  {
    id: "frontend-mobile",
    index: "01",
    title: "FRONTEND & MOBILE",
    headerColor: "blue",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "React Native / Expo",
    ],
  },
  {
    id: "backend-infra",
    index: "02",
    title: "BACKEND & INFRA",
    headerColor: "yellow",
    items: [
      "Laravel",
      "NestJS",
      "Node.js",
      "PHP",
      "PostgreSQL",
      "MySQL",
      "Prisma ORM",
      "Supabase",
      "Docker",
      "REST API",
    ],
  },
  {
    id: "ml-data-science",
    index: "03",
    title: "ML & DATA SCIENCE",
    headerColor: "mint",
    items: [
      "Python",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "PyTorch",
      "Streamlit",
      "Google Colab",
    ],
  },
  {
    id: "design-workflow",
    index: "04",
    title: "DESIGN & WORKFLOW",
    headerColor: "pink",
    items: [
      "Figma",
      "Git & GitHub",
      "PHPUnit & Jest",
      "Postman",
      "Linux / Nginx",
      "Vercel",
    ],
  },
] as const;
