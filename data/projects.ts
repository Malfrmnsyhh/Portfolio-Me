import type { FolderCardTheme, FolderTabColor } from "@/components/ui/FolderCard";

export type ProjectCategory = "web" | "ml" | "desktop" | "design";
export type ProjectTier = "featured" | "secondary" | "archive";
export type FeaturedPreviewVariant = "msdc-dashboard" | "daydone-multiplatform";
export type SecondaryPreviewVariant =
  | "ann-chart"
  | "sipandu-ledger"
  | "mountix-ops";

export interface ProjectFolderConfig {
  theme: FolderCardTheme;
  tabColor: FolderTabColor;
  tabLabel: string;
  secondaryTabLabel?: string;
  tabOffset?: "left" | "staggered";
  previewVariant: FeaturedPreviewVariant;
  stackHighlights: readonly string[];
}

export interface Project {
  slug: string;
  name: string;
  description: string;
  shortDescription?: string;
  thumbnail: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  category: ProjectCategory;
  featured: boolean;
  tier: ProjectTier;
  year: string;
  meta?: string;
  highlightMetric?: string;
  previewBadge?: string;
  previewVariant?: SecondaryPreviewVariant;
  folderConfig?: ProjectFolderConfig;
}

export const projects: Project[] = [
  {
    slug: "msdc-data-center-ops",
    name: "MSDC Data Center Ops",
    description:
      "Data-center operations suite managing 42U rack allocations with row-locking, IPAM / Cross-Connect topology, ASHRAE IoT thermal telemetry, and encrypted HLS CCTV streaming.",
    shortDescription:
      "42U rack-locking ERP, IPAM/Cross-Connect, ASHRAE IoT telemetry & encrypted HLS CCTV.",
    thumbnail: "",
    techStack: ["Laravel", "PHP", "MySQL", "IoT ASHRAE", "HLS CCTV"],
    githubUrl: "https://github.com/Malfrmnsyhh",
    category: "web",
    featured: true,
    tier: "featured",
    year: "2026",
    meta: "ENTERPRISE ERP · JTV SURABAYA · 2026",
    highlightMetric: "42U Rack Locking · 170 PHPUnit Scenarios",
    previewBadge: "MSDC · RACK 42U TELEMETRY",
    folderConfig: {
      theme: "dark",
      tabColor: "blue",
      tabLabel: "PROJECT 01",
      secondaryTabLabel: "ENTERPRISE ERP · JTV SURABAYA",
      tabOffset: "left",
      previewVariant: "msdc-dashboard",
      stackHighlights: [
        "LARAVEL ERP",
        "170 PHPUNIT TESTS",
        "ASHRAE IOT + HLS CCTV",
      ],
    },
  },
  {
    slug: "daydone-logbook",
    name: "DayDone Logbook",
    description:
      "Cross-platform daily internship logbook unifying NestJS API, React Vite web dashboard, Expo mobile app, and automated Google Drive sync — verified by 642 automated tests.",
    shortDescription:
      "Cross-platform NestJS, React Vite & Expo logbook with Google Drive sync and 642 passing tests.",
    thumbnail: "",
    techStack: ["NestJS", "React Vite", "Expo", "TypeScript", "Google Drive API"],
    githubUrl: "https://github.com/Malfrmnsyhh",
    category: "web",
    featured: true,
    tier: "featured",
    year: "2026",
    meta: "FULL-STACK MONOREPO · WEB & MOBILE · 2026",
    highlightMetric: "642 Automated Tests · Web & Mobile Sync",
    previewBadge: "DAYDONE · WEB + EXPO MOBILE",
    folderConfig: {
      theme: "yellow",
      tabColor: "yellow",
      tabLabel: "PROJECT 02 · WEB & MOBILE MONOREPO",
      tabOffset: "staggered",
      previewVariant: "daydone-multiplatform",
      stackHighlights: [
        "NESTJS + VITE",
        "EXPO MOBILE",
        "642 TESTS PASSING",
      ],
    },
  },
  {
    slug: "prediksi-harga-beras",
    name: "ANN Rice Price Predictor",
    description:
      "Backpropagation neural network (MLPRegressor) modeling East Java medium rice price fluctuations with lag features, MinMaxScaler normalization, and an interactive Streamlit forecast UI.",
    shortDescription:
      "Backpropagation neural network modeling East Java rice price fluctuations with an interactive Streamlit forecast UI.",
    thumbnail: "/projects/ANN.png",
    techStack: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
    githubUrl: "https://github.com/Malfrmnsyhh/ANN-Backpropagation-Beras-Jatim",
    liveUrl:
      "https://ann-backpropagation-beras-jatim-t3psywvcas8i2sjkddxfme.streamlit.app/",
    category: "ml",
    featured: true,
    tier: "secondary",
    year: "2025",
    meta: "APPLIED ML · TIME-SERIES FORECAST",
    previewBadge: "STREAMLIT · EAST JAVA RICE ANN",
    previewVariant: "ann-chart",
  },
  {
    slug: "si-pandu-v2",
    name: "SI PANDU v2.0",
    description:
      "Civic-fintech waste-bank platform digitizing deposit ledgers, citizen savings balances, and scheduled neighborhood pickups with a crisp editorial workflow.",
    shortDescription:
      "Civic-fintech waste-bank platform digitizing deposit ledgers, citizen rewards, and scheduled neighborhood pickups.",
    thumbnail: "",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/Malfrmnsyhh",
    category: "web",
    featured: true,
    tier: "secondary",
    year: "2026",
    meta: "CIVIC FINTECH · WASTE BANK",
    previewBadge: "SI PANDU V2.0 · WASTE BANK",
    previewVariant: "sipandu-ledger",
  },
  {
    slug: "mountix",
    name: "Mountix",
    description:
      "Online mountain hiking reservation platform featuring daily quota control, climber NIK validation, QR Code digital E-Tickets, JWT authentication, and RBAC admin payment verification.",
    shortDescription:
      "End-to-end mountain reservation, quota scheduling, QR E-Ticket check-in, and operational verification built with Laravel 12.",
    thumbnail: "/projects/mountix.png",
    techStack: ["Laravel", "Tailwind CSS", "JWT", "MySQL"],
    githubUrl: "https://github.com/Malfrmnsyhh/Mountix",
    category: "web",
    featured: true,
    tier: "secondary",
    year: "2025",
    meta: "RESERVATION OPS · QR E-TICKET",
    previewBadge: "MOUNTIX · RESERVATION OPS",
    previewVariant: "mountix-ops",
  },
  {
    slug: "todoi",
    name: "TODOI",
    description:
      "Full-stack task management app with Supabase Auth, Prisma ORM, Zustand state management, overdue detection, productivity analytics via Recharts, and JSON export.",
    thumbnail: "/projects/todoi.png",
    techStack: ["Next.js", "TypeScript", "Prisma", "Supabase", "Zustand"],
    githubUrl: "https://github.com/Malfrmnsyhh/TODOI",
    liveUrl: "https://todoi-app.vercel.app/",
    category: "web",
    featured: false,
    tier: "archive",
    year: "2025",
    meta: "PRODUCTIVITY · FULL-STACK WEB",
    previewBadge: "TODOI · TASK ANALYTICS",
  },
  {
    slug: "kios-sehat",
    name: "Kios Sehat",
    description:
      "Digitalization platform for a family traditional herbal medicine (jamu) business with product catalog, customer ordering flow, and admin CRUD order tracking.",
    thumbnail: "/projects/kios-sehat.png",
    techStack: ["PHP Native", "MySQL", "Bootstrap 5", "Docker"],
    githubUrl: "https://github.com/Malfrmnsyhh/Kios-sehat",
    category: "web",
    featured: false,
    tier: "archive",
    year: "2024",
    meta: "MSME DIGITALIZATION · WEB APP",
    previewBadge: "KIOS SEHAT · JAMU STORE",
  },
  {
    slug: "sikampus",
    name: "SiKampus",
    description:
      "Centralized campus administration dashboard enabling academic operators to manage student, lecturer, and institutional records efficiently.",
    thumbnail: "/projects/sikampus.png",
    techStack: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    githubUrl: "https://github.com/Malfrmnsyhh/dahsboard_admin",
    category: "web",
    featured: false,
    tier: "archive",
    year: "2024",
    meta: "CAMPUS ADMIN · CRUD SYSTEM",
    previewBadge: "SIKAMPUS · ADMIN PANEL",
  },
  {
    slug: "amera-coffee",
    name: "Amera Coffee POS",
    description:
      "Desktop Point-of-Sale system with Admin/Cashier RBAC, DAO & MVC architecture, ACID-compliant MySQL transactions (auto-commit/rollback), receipt printing, and member management.",
    thumbnail: "/projects/POS.jpeg",
    techStack: ["Java", "Swing", "MySQL", "NetBeans"],
    githubUrl: "https://github.com/Malfrmnsyhh/amera-coffee-POS-java",
    category: "desktop",
    featured: false,
    tier: "archive",
    year: "2025",
    meta: "DESKTOP POS · ACID TRANSACTIONS",
    previewBadge: "AMERA COFFEE · JAVA POS",
  },
  {
    slug: "studytrack",
    name: "StudyTrack",
    description:
      "Mobile study habit & progress tracker UI/UX design system built with an 8px grid, reusable Figma components, and an end-to-end interactive clickable prototype.",
    thumbnail: "/projects/prototype.png",
    techStack: ["Figma", "Design System", "Prototyping", "Wireframing"],
    githubUrl: "",
    liveUrl:
      "https://www.figma.com/proto/M77H09jtfWvCokPoBvAMrj/Project-UAS-UI-UX?page-id=9%3A125&node-id=64-2889&viewport=537%2C279%2C0.45&t=4P67QXZrwcDzPlMo-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=24%3A948",
    category: "design",
    featured: false,
    tier: "archive",
    year: "2025",
    meta: "UI/UX DESIGN · FIGMA PROTOTYPE",
    previewBadge: "STUDYTRACK · MOBILE UX",
  },
  {
    slug: "trackerio",
    name: "Traker.io",
    description:
      "Lightweight personal cashflow tracker for logging income and expenses, monitoring real-time balance summaries, and reviewing transaction history.",
    thumbnail: "/projects/tracker.io.png",
    techStack: ["HTML", "JavaScript", "CSS"],
    githubUrl: "https://github.com/Malfrmnsyhh/expense-tracker-app",
    category: "web",
    featured: false,
    tier: "archive",
    year: "2024",
    meta: "CASHFLOW TRACKER · FRONTEND",
    previewBadge: "TRAKER.IO · EXPENSE LOG",
  },
];

export const featuredFolderProjects = projects.filter(
  (project) => project.tier === "featured"
);

export const secondaryLandingProjects = projects.filter(
  (project) => project.tier === "secondary"
);
