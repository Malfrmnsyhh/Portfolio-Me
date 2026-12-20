"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { CertificateCard } from "@/components/ui/CertificateCard";
import { SectionContainer } from "@/components/ui/SectionContainer";
import {
  certificateCategories,
  certificates,
  type CertificateCategory,
} from "@/data/certificates";
import { paperLiftSpring, tactileSpring } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FilterCategory = "All" | CertificateCategory;

export default function CertificateClient() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");

  const filteredCertificates = useMemo(() => {
    if (activeCategory === "All") return certificates;
    return certificates.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      All: certificates.length,
      "Certification & Bootcamp": 0,
      "Committee & Volunteering": 0,
      "Seminar & Workshop": 0,
      "Honors, Presenter & IP/HKI": 0,
    };
    certificates.forEach((cert) => {
      counts[cert.category] += 1;
    });
    return counts;
  }, []);

  return (
    <main className="min-h-screen bg-notebook-paper pb-32 md:pb-20">
      <SectionContainer
        spacing="compact"
        ariaLabelledBy="all-certificates-heading"
      >
        {/* Header */}
        <div className="mb-10 flex flex-col items-start gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-[6px] border-[1.5px] border-border-crisp bg-bg-surface-card px-4 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary hover:bg-bg-chrome-bar focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
          >
            <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
            <span>BACK TO HOME</span>
          </Link>

          <div className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-2">
              <span className="type-ui-mono-meta text-ink-secondary">
                ARCHIVE // CREDENTIALS &amp; ACTIVITIES
              </span>
              <h1
                id="all-certificates-heading"
                className="type-section-h1 text-ink-primary"
              >
                CERTIFICATES &amp; CREDENTIALS
              </h1>
              <p className="type-body-regular max-w-2xl text-ink-secondary">
                Verified technical certifications, bootcamps, campus committee
                roles, seminars, and national conference presentations.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center rounded-[2px] border border-border-crisp bg-note-cream px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] tabular-nums text-ink-primary">
              {filteredCertificates.length} OF {certificates.length} RECORDS
            </span>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="group"
          aria-label="Filter certificates by category"
          className="mb-10 flex flex-wrap items-center gap-2.5"
        >
          {certificateCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-border-crisp px-4 font-mono text-xs font-bold uppercase tracking-[0.05em] text-ink-primary select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp",
                  !isActive && "bg-bg-surface-card hover:bg-bg-chrome-bar"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="certificates-active-category"
                    transition={tactileSpring}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[4px] bg-folder-yellow"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span className="relative z-10 rounded-[2px] border border-border-crisp/70 bg-bg-paper/85 px-1.5 py-0.5 text-[10px] tabular-nums text-ink-primary">
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial Certificates Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert, idx) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={paperLiftSpring}
                className="h-full"
              >
                <CertificateCard certificate={cert} idx={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredCertificates.length === 0 && (
          <div className="mt-8 rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card p-10 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-secondary">
              NO CREDENTIALS FOUND IN THIS CATEGORY.
            </p>
          </div>
        )}
      </SectionContainer>
    </main>
  );
}
