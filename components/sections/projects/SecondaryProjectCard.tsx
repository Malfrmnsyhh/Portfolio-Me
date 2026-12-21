"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { fadeUpItem, retroPressSpring } from "@/lib/motion";

export interface SecondaryProjectCardProps {
  project: Project;
}

function EditorialSchematicPreview({ project }: { project: Project }) {
  if (project.previewVariant === "sipandu-ledger") {
    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full flex-col justify-between bg-bg-paper p-3.5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-ink-secondary">
            {project.previewBadge ?? "SI PANDU V2.0 · WASTE BANK"}
          </span>
          <span className="shrink-0 rounded-[2px] border border-border-crisp bg-note-mint px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-ink-primary">
            CIVIC FINTECH
          </span>
        </div>

        <div className="mt-2 flex flex-1 flex-col justify-between rounded-[2px] border border-border-crisp bg-bg-surface-card p-3">
          <div>
            <p className="font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-ink-secondary">
              CITIZEN SAVINGS BALANCE
            </p>
            <p className="mt-1 font-display text-2xl leading-none tabular-nums text-ink-primary">
              RP 1.480.000
            </p>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-border-subtle pt-2 font-mono text-[9px] font-semibold text-ink-secondary">
            <span>DEPOSIT LEDGER</span>
            <span className="rounded-[2px] bg-note-yellow px-1.5 py-0.5 font-bold text-ink-primary">
              +14.5 KG
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-bg-paper p-3.5"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-ink-secondary">
          {project.previewBadge ?? project.meta ?? project.category.toUpperCase()}
        </span>
        <span className="shrink-0 rounded-[2px] border border-border-crisp bg-note-cream px-1.5 py-0.5 font-mono text-[9px] font-bold tabular-nums text-ink-primary">
          {project.year}
        </span>
      </div>

      <div className="mt-2 flex flex-1 flex-col justify-between rounded-[2px] border border-border-crisp bg-bg-surface-card p-3">
        <p className="font-display text-xl uppercase leading-tight text-ink-primary">
          {project.name}
        </p>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-ink-secondary">
          {project.highlightMetric ?? project.techStack.slice(0, 3).join(" · ")}
        </p>
      </div>
    </div>
  );
}

export function SecondaryProjectCard({ project }: SecondaryProjectCardProps) {
  const stackLine = project.techStack.slice(0, 4).join(" · ");

  const isSipandu = project.previewVariant === "sipandu-ledger";

  return (
    <motion.article
      variants={fadeUpItem}
      whileHover={{
        y: -4,
        rotate: isSipandu ? -0.5 : 0,
        boxShadow: "4px 4px 0px #141414",
        transition: retroPressSpring,
      }}
      className="flex h-full flex-col overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card will-change-transform"
    >
      {/* 16:10 Editorial Preview / Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b-[1.5px] border-border-crisp bg-bg-placeholder">
        {project.thumbnail ? (
          <>
            <Image
              src={project.thumbnail}
              alt={`${project.name} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
            <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-[2px] border border-border-crisp bg-bg-paper/95 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-ink-primary">
              {project.year} · {project.category}
            </span>
          </>
        ) : (
          <EditorialSchematicPreview project={project} />
        )}
      </div>

      {/* Editorial Content Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="type-ui-mono-meta text-ink-secondary">{stackLine}</p>

        <h3 className="font-display text-2xl uppercase leading-[1.08] tracking-[-0.02em] text-ink-primary">
          {project.name}
        </h3>

        <p className="type-body-regular flex-1 text-ink-secondary">
          {project.shortDescription ?? project.description}
        </p>

        {/* Crisp Action Buttons (>= 44px touch target) */}
        <div className="mt-2 flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[6px] border-[1.5px] border-border-crisp bg-bg-surface-card px-3.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary transition-transform duration-150 hover:-translate-y-0.5 hover:bg-bg-chrome-bar focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
            >
              <span>GITHUB</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[6px] border-[1.5px] border-border-crisp bg-folder-yellow px-3.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#E5B625] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
            >
              <span>LIVE DEMO</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
