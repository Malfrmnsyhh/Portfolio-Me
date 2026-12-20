"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { SecondaryProjectCard } from "@/components/sections/projects/SecondaryProjectCard";
import { CategoryFilter } from "@/components/ui/CategoryFilter";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { projects } from "@/data/projects";
import { paperLiftSpring } from "@/lib/motion";

export function ProjectsClient() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === "all") return true;
    return project.category === activeCategory;
  });

  return (
    <main className="min-h-screen bg-notebook-paper pb-32 md:pb-20">
      <SectionContainer spacing="compact" ariaLabelledBy="all-projects-heading">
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
                ARCHIVE // COMPLETE CATALOG
              </span>
              <h1
                id="all-projects-heading"
                className="type-section-h1 text-ink-primary"
              >
                ALL PROJECTS
              </h1>
              <p className="type-body-regular max-w-2xl text-ink-secondary">
                Enterprise data-center tools, cross-platform monorepos, applied
                machine learning models, and web/desktop systems built to ship.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center rounded-[2px] border border-border-crisp bg-note-cream px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] tabular-nums text-ink-primary">
              {filteredProjects.length} OF {projects.length} WORKS
            </span>
          </div>
        </div>

        {/* Category Filters */}
        <CategoryFilter
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        {/* Editorial Project Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={paperLiftSpring}
                className="h-full"
              >
                <SecondaryProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-8 rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card p-10 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-secondary">
              NO PROJECTS FOUND IN THIS CATEGORY.
            </p>
          </div>
        )}
      </SectionContainer>
    </main>
  );
}
