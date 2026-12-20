import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Portfolio Akmal",
  description:
    "Personal portfolio of Muhammad Akmal Firmansyah. Computer Science student, Full Stack Web Developer, and Machine Learning Enthusiast building modern web applications.",
  keywords: [
    "Muhammad Akmal Firmansyah",
    "Full Stack Developer",
    "Web Developer",
    "React",
    "Next.js",
    "Machine Learning",
    "Indonesia",
  ],
  authors: [{ name: "Muhammad Akmal Firmansyah" }],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Portfolio Akmal",
    description:
      "Computer Science student and Full Stack Web Developer building modern web applications.",
    type: "website",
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
