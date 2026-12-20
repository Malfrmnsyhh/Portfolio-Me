"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CertificateCard } from "@/components/ui/CertificateCard";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { certificates, featuredCertificates } from "@/data/certificates";
import { fadeUpItem, staggerContainer, viewportOnce } from "@/lib/motion";

const CATEGORY_SUMMARY = [
  {
    label: "Certifications",
    count: certificates.filter((c) => c.category === "Certification & Bootcamp")
      .length,
  },
  {
    label: "Committees",
    count: certificates.filter((c) => c.category === "Committee & Volunteering")
      .length,
  },
  {
    label: "Seminar",
    count: certificates.filter((c) => c.category === "Seminar & Workshop")
      .length,
  },
  {
    label: "National Presenter",
    count: certificates.filter(
      (c) => c.category === "Honors, Presenter & IP/HKI"
    ).length,
  },
] as const;

export function Certificates() {
  const highlighted = featuredCertificates.slice(0, 3);

  return (
    <SectionContainer
      id="certificates"
      spacing="none"
      ariaLabelledBy="certificates-heading"
      className="overflow-x-clip pt-4 pb-[72px] md:pt-6 md:pb-24"
    >
      {/* Header Row */}
      <motion.div
        variants={fadeUpItem}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end md:mb-10"
      >
        <div className="flex flex-col gap-3">
          <h2
            id="certificates-heading"
            className="type-section-h1 text-ink-primary"
          >
            CERTIFICATES &amp; CREDENTIALS
          </h2>

          {/* Verified Archive Summary Breakdown */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_SUMMARY.map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center rounded-[2px] border border-border-crisp bg-bg-surface-card px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.05em] tabular-nums text-ink-secondary"
              >
                {item.count} {item.label}
              </span>
            ))}
          </div>
        </div>

        <Link
          href="/certificate"
          className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-border-crisp bg-bg-surface-card px-5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary hover:bg-folder-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp sm:w-auto"
        >
          <span>VIEW ALL CERTIFICATES ({certificates.length})</span>
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </Link>
      </motion.div>

      {/* 3-Column Editorial Certificates Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
      >
        {highlighted.map((cert, idx) => (
          <CertificateCard key={cert.id} certificate={cert} idx={idx} />
        ))}
      </motion.div>
    </SectionContainer>
  );
}
