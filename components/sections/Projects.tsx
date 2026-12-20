"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FeaturedFolderCard } from "@/components/sections/projects/FeaturedFolderCard";
import { SecondaryProjectCard } from "@/components/sections/projects/SecondaryProjectCard";
import { SectionContainer } from "@/components/ui/SectionContainer";
import {
  featuredFolderProjects,
  secondaryLandingProjects,
} from "@/data/projects";
import { fadeUpItem, staggerContainer, viewportOnce } from "@/lib/motion";

export function Projects() {
  return (
    <SectionContainer
      id="projects"
      spacing="default"
      ariaLabelledBy="featured-works-heading"
      className="overflow-x-clip"
    >
      {/* Featured Works Header Row */}
      <motion.div
        variants={fadeUpItem}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end md:mb-12"
      >
        <div className="flex flex-col gap-2">
          <span className="type-ui-mono-meta text-ink-secondary">
            02 // SELECTED SYSTEMS &amp; CASE STUDIES
          </span>
          <h2
            id="featured-works-heading"
            className="type-section-h1 text-ink-primary"
          >
            FEATURED WORKS
          </h2>
        </div>

        <Link
          href="/projects"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-border-crisp bg-bg-surface-card px-4 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary hover:bg-folder-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
        >
          <span>VIEW ALL PROJECTS</span>
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </Link>
      </motion.div>

      {/* Tier 1: Stacked Archive Folder Cards (0deg Upright, -14px / -20px Overlap) */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="flex flex-col"
      >
        {featuredFolderProjects.map((project, index) => (
          <FeaturedFolderCard
            key={project.slug}
            project={project}
            index={index}
          />
        ))}
      </motion.div>

      {/* Tier 2: Secondary 3-Column Editorial Project Grid */}
      <div className="mt-12 md:mt-16">
        <p className="type-ui-mono-meta mb-5 text-ink-secondary">
          MORE SELECTED PROJECTS · APPLIED ML, CIVIC FINTECH &amp; OPS
        </p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {secondaryLandingProjects.map((project) => (
            <SecondaryProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
