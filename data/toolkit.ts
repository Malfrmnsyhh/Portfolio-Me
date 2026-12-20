export type ToolkitHeaderTone =
  | "blue"
  | "yellow"
  | "mint"
  | "cream"
  | "chrome"
  | "pink";

export interface ToolkitCategory {
  id: string;
  title: string;
  headerColor: ToolkitHeaderTone;
  items: readonly string[];
}

export const toolkitCategories: readonly ToolkitCategory[] = [
  {
    id: "frontend-mobile",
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
    id: "backend-api",
    title: "BACKEND & API",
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
      "REST API",
      "Swagger / OpenAPI",
    ],
  },
  {
    id: "ml-data-science",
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
    id: "devops-infra",
    title: "DEVOPS & INFRASTRUCTURE",
    headerColor: "cream",
    items: [
      "Docker",
      "GitHub Actions",
      "Git & GitHub",
      "Linux Server / VPS",
      "Nginx",
      "Postman",
      "Vercel",
    ],
  },
  {
    id: "networking-ipam",
    title: "NETWORKING & IPAM",
    headerColor: "chrome",
    items: [
      "GNS3",
      "MikroTik",
      "Cisco",
      "IPAM",
      "Network Topology Design",
      "Routing & Subnetting",
      "WinBox / Wireshark",
    ],
  },
  {
    id: "design-qa-workflow",
    title: "DESIGN & QA WORKFLOW",
    headerColor: "pink",
    items: [
      "Figma",
      "UI/UX Design Systems",
      "PHPUnit & Jest",
      "Zod Validation",
      "Atomic Git Flow",
    ],
  },
] as const;
