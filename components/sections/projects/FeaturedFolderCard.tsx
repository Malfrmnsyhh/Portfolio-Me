"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Radio, Server, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FolderCard } from "@/components/ui/FolderCard";
import type { FeaturedPreviewVariant, Project } from "@/data/projects";
import { fadeUpItem } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface FeaturedFolderCardProps {
  project: Project;
  index: number;
}

function PulsingStatusDot({
  delay = 0,
  className,
}: {
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      animate={
        prefersReducedMotion
          ? undefined
          : { opacity: [1, 0.35, 1], scale: [1, 1.25, 1] }
      }
      transition={
        prefersReducedMotion
          ? undefined
          : { duration: 2.2, repeat: Infinity, ease: "easeInOut", delay }
      }
      className={cn(
        "inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-chrome-green",
        className
      )}
    />
  );
}

function DeviceFramedPreview({ variant }: { variant: FeaturedPreviewVariant }) {
  if (variant === "msdc-dashboard") {
    return (
      <div
        aria-hidden="true"
        className="w-full overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-paper text-ink-primary"
      >
        {/* Retro Browser Chrome Bar */}
        <div className="flex items-center justify-between border-b border-border-crisp bg-bg-chrome-bar px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-red" />
            <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-yellow" />
            <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-green" />
          </div>
          <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-ink-secondary">
            msdc.ops / rack-42u
          </span>
          <span className="inline-flex items-center gap-1 rounded-[2px] border border-border-crisp bg-note-mint px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-ink-primary">
            <PulsingStatusDot className="border border-border-crisp/60" />
            LIVE
          </span>
        </div>

        {/* 16:10 Dashboard Schematic */}
        <div className="grid aspect-[16/10] grid-cols-12 gap-2.5 bg-bg-paper p-3 sm:p-4">
          {/* Left: 42U Rack Slots */}
          <div className="col-span-5 flex flex-col justify-between rounded-[2px] border border-border-crisp bg-folder-dark p-2.5 text-bg-surface-card">
            <div className="flex items-center justify-between gap-1">
              <span className="flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-note-yellow">
                <Server size={11} strokeWidth={2} />
                RACK A-04
              </span>
              <span className="font-mono text-[9px] tabular-nums text-note-mint">
                42U
              </span>
            </div>

            <div className="my-2 flex flex-col gap-1.5">
              {[
                { u: "U42", label: "CORE-SW01", tone: "bg-folder-blue-tab" },
                { u: "U38", label: "IPAM-GW", tone: "bg-note-mint" },
                { u: "U32", label: "HLS-NVR", tone: "bg-folder-yellow" },
                { u: "U24", label: "LOCKED", tone: "bg-note-pink" },
              ].map((slot) => (
                <div
                  key={slot.u}
                  className="flex items-center justify-between rounded-[2px] border border-[#3F3F46] bg-[#27272A] px-2 py-1"
                >
                  <span className="font-mono text-[9px] tabular-nums text-[#D4D4D8]">
                    {slot.u}
                  </span>
                  <span className="truncate px-1 font-mono text-[9px] font-semibold text-bg-surface-card">
                    {slot.label}
                  </span>
                  <span className={cn("h-2 w-2 shrink-0 rounded-full", slot.tone)} />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[#3F3F46] pt-1.5 font-mono text-[9px] text-[#D4D4D8]">
              <span>ROW LOCK</span>
              <span className="font-bold text-note-mint">ACTIVE</span>
            </div>
          </div>

          {/* Right: Telemetry & CCTV Panels */}
          <div className="col-span-7 flex flex-col justify-between gap-2">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[2px] border border-border-crisp bg-note-blue p-2">
                <p className="font-mono text-[9px] font-bold uppercase text-ink-secondary">
                  ASHRAE TEMP
                </p>
                <p className="mt-1 font-display text-xl leading-none tabular-nums text-ink-primary sm:text-2xl">
                  21.4°C
                </p>
              </div>
              <div className="rounded-[2px] border border-border-crisp bg-note-yellow p-2">
                <p className="font-mono text-[9px] font-bold uppercase text-ink-secondary">
                  PHPUNIT SUITE
                </p>
                <p className="mt-1 font-display text-xl leading-none tabular-nums text-ink-primary sm:text-2xl">
                  170 PASS
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between rounded-[2px] border border-border-crisp bg-bg-surface-card p-2.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 font-mono text-[9px] font-bold uppercase text-ink-primary">
                  <Radio size={11} strokeWidth={2} />
                  IPAM + HLS CCTV STREAM
                </span>
                <span className="font-mono text-[9px] font-bold text-ink-secondary">
                  AES-128
                </span>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {["CAM-01", "CAM-02", "CAM-03"].map((cam, camIdx) => (
                  <div
                    key={cam}
                    className="flex flex-col justify-between rounded-[2px] border border-border-crisp bg-bg-placeholder px-2 py-2"
                  >
                    <PulsingStatusDot delay={camIdx * 0.45} />
                    <span className="mt-2 font-mono text-[9px] font-bold text-ink-primary">
                      {cam}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-paper text-ink-primary"
    >
      {/* Retro Browser Chrome Bar */}
      <div className="flex items-center justify-between border-b border-border-crisp bg-bg-chrome-bar px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-red" />
          <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-yellow" />
          <span className="h-2.5 w-2.5 rounded-full border border-border-crisp bg-chrome-green" />
        </div>
        <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-ink-secondary">
          daydone.app / web + expo
        </span>
        <span className="inline-flex items-center gap-1 rounded-[2px] border border-border-crisp bg-note-yellow px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-ink-primary">
          <PulsingStatusDot className="border border-border-crisp/60" />
          SYNCED
        </span>
      </div>

      {/* 16:10 Web + Mobile Split Schematic */}
      <div className="grid aspect-[16/10] grid-cols-12 gap-2.5 bg-bg-paper p-3 sm:p-4">
        {/* Left: Web Dashboard */}
        <div className="col-span-8 flex flex-col justify-between rounded-[2px] border border-border-crisp bg-bg-surface-card p-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-ink-primary">
              INTERNSHIP LOGBOOK
            </span>
            <span className="rounded-[2px] border border-border-crisp bg-note-mint px-1.5 py-0.5 font-mono text-[9px] font-bold tabular-nums text-ink-primary">
              642 TESTS
            </span>
          </div>

          <div className="my-2 flex flex-col gap-1.5">
            {[
              { day: "MON", task: "NestJS Drive Sync Worker", badge: "DONE" },
              { day: "TUE", task: "React Vite Timeline Export", badge: "DONE" },
              { day: "WED", task: "Expo Offline Queue", badge: "SYNC" },
            ].map((entry) => (
              <div
                key={entry.day}
                className="flex items-center justify-between gap-2 rounded-[2px] border border-border-subtle bg-bg-paper px-2 py-1.5"
              >
                <span className="font-mono text-[9px] font-bold text-ink-secondary">
                  {entry.day}
                </span>
                <span className="truncate font-sans text-[10px] font-semibold text-ink-primary">
                  {entry.task}
                </span>
                <span className="shrink-0 rounded-[2px] border border-border-crisp bg-note-cream px-1.5 py-0.5 font-mono text-[8px] font-bold text-ink-primary">
                  {entry.badge}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-border-subtle pt-1.5 font-mono text-[9px] font-semibold text-ink-secondary">
            <span>DRIVE BACKUP</span>
            <span className="inline-flex items-center gap-1 text-ink-primary">
              <CheckCircle2 size={10} strokeWidth={2.2} />
              AUTO-EXPORT
            </span>
          </div>
        </div>

        {/* Right: Mobile Expo Phone Frame */}
        <div className="col-span-4 flex flex-col justify-between rounded-[6px] border-[1.5px] border-border-crisp bg-folder-dark p-2 text-bg-surface-card">
          <div className="flex items-center justify-between">
            <Smartphone size={11} strokeWidth={2} className="text-folder-yellow" />
            <span className="font-mono text-[8px] font-bold uppercase text-note-blue">
              EXPO
            </span>
          </div>

          <div className="my-1.5 flex flex-1 flex-col justify-center gap-1.5 rounded-[2px] bg-bg-paper p-2 text-ink-primary">
            <span className="font-mono text-[8px] font-bold uppercase text-ink-secondary">
              TODAY LOG
            </span>
            <span className="h-1.5 w-full rounded-[1px] bg-ink-primary" />
            <span className="h-1.5 w-4/5 rounded-[1px] bg-ink-secondary/60" />
            <div className="mt-1 rounded-[2px] border border-border-crisp bg-folder-yellow px-1.5 py-1 text-center font-mono text-[8px] font-bold text-ink-primary">
              CHECK IN
            </div>
          </div>

          <span className="mx-auto h-1 w-8 rounded-full bg-[#52525B]" />
        </div>
      </div>
    </div>
  );
}

export function FeaturedFolderCard({
  project,
  index,
}: FeaturedFolderCardProps) {
  const config = project.folderConfig;
  if (!config) return null;

  const isDark = config.theme === "dark";
  const isStacked = index > 0;
  const ctaHref = project.liveUrl || project.githubUrl || "/projects";
  const isExternal = ctaHref.startsWith("http");

  return (
    <motion.div
      variants={fadeUpItem}
      className={cn(
        "relative focus-within:z-30",
        index === 0 ? "z-10 hover:z-30" : "z-20 hover:z-30"
      )}
    >
      <FolderCard
        theme={config.theme}
        tabLabel={`• ${config.tabLabel}`}
        tabColor={config.tabColor}
        secondaryTabLabel={config.secondaryTabLabel}
        tabOffset={config.tabOffset ?? "left"}
        stacked={isStacked}
        bodyClassName="p-5 sm:p-6 md:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Content Column */}
          <div className="flex flex-col items-start gap-4 lg:col-span-6">
            {project.meta && (
              <p
                className={cn(
                  "type-ui-mono-meta",
                  isDark ? "text-note-yellow" : "text-ink-primary"
                )}
              >
                • {project.meta}
              </p>
            )}

            <h3
              className={cn(
                "type-project-h2",
                isDark ? "text-bg-surface-card" : "text-ink-primary"
              )}
            >
              {project.name}
            </h3>

            {/* Mobile Preview Placement (between title and description, matching Frame 02) */}
            <div className="w-full lg:hidden">
              <DeviceFramedPreview variant={config.previewVariant} />
            </div>

            <p
              className={cn(
                "type-body-regular",
                isDark ? "text-[#E4E4E7]" : "text-ink-primary"
              )}
            >
              {project.description}
            </p>

            {project.highlightMetric && (
              <p
                className={cn(
                  "font-mono text-xs font-bold uppercase tracking-[0.05em] tabular-nums",
                  isDark ? "text-note-mint" : "text-ink-primary"
                )}
              >
                {project.highlightMetric}
              </p>
            )}

            {/* Stack Highlight Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {config.stackHighlights.map((chip) => (
                <span
                  key={chip}
                  className={cn(
                    "inline-flex items-center rounded-[4px] border px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.05em]",
                    isDark
                      ? "border-[#52525B] bg-[#27272A] text-bg-surface-card"
                      : "border-border-crisp bg-bg-paper text-ink-primary"
                  )}
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* High-Contrast WCAG AA CTA (>= 48px) */}
            <div className="w-full pt-2 sm:w-auto">
              <Button
                variant={isDark ? "accent" : "primary"}
                size="lg"
                href={ctaHref}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="w-full sm:w-auto"
              >
                <span>{project.liveUrl ? "VIEW LIVE PROJECT" : "VIEW REPOSITORY"}</span>
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Desktop 16:10 Device-Framed Preview Column */}
          <div className="hidden lg:col-span-6 lg:block">
            <DeviceFramedPreview variant={config.previewVariant} />
          </div>
        </div>
      </FolderCard>
    </motion.div>
  );
}
