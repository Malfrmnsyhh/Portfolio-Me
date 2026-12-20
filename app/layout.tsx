import type { Metadata, Viewport } from "next";
import {
  Anton,
  Caveat,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Navbar } from "@/components/sections/Navbar";
import { Providers } from "@/components/providers";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://akmalfirmansyah.vercel.app";
const SITE_TITLE =
  "Muhammad Akmal Firmansyah — Full-Stack Developer & ML Engineer";
const SITE_DESCRIPTION =
  'Portfolio of Muhammad Akmal Firmansyah, Full-Stack Developer & Machine Learning / Data Science practitioner in Surabaya, Indonesia (UPN "Veteran" Jawa Timur, JTV Jawa Pos Group, PT PAL Indonesia).';

export const viewport: Viewport = {
  themeColor: "#F8F7F4",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Akmal Firmansyah",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Muhammad Akmal Firmansyah",
    "Full-Stack Developer",
    "Machine Learning",
    "Data Science",
    "Next.js",
    "Laravel",
    "NestJS",
    "React Native Expo",
    "Surabaya",
    "UPN Veteran Jawa Timur",
    "PT PAL Indonesia",
    "JTV Jawa Pos Group",
  ],
  authors: [{ name: "Muhammad Akmal Firmansyah" }],
  creator: "Muhammad Akmal Firmansyah",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Akmal Firmansyah Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/photo1.jpeg",
        width: 1200,
        height: 1500,
        alt: "Portrait of Muhammad Akmal Firmansyah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/photo1.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${caveat.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-bg-paper text-ink-primary font-sans antialiased">
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
