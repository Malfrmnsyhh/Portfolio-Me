"use client";

import { useId, useRef, type PointerEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Eye, X } from "lucide-react";
import type { Certificate, CertificateCategory } from "@/data/certificates";
import { fadeUpItem, paperHover } from "@/lib/motion";
import { cn } from "@/lib/utils";

const CATEGORY_TAPE_STYLE: Record<CertificateCategory, string> = {
  "Certification & Bootcamp": "bg-note-yellow",
  "Committee & Volunteering": "bg-note-blue",
  "Seminar & Workshop": "bg-note-mint",
  "Honors, Presenter & IP/HKI": "bg-note-pink",
};

export interface CertificateCardProps {
  certificate: Certificate;
  idx?: number;
}

function EditorialCertificateFallback({
  certificate,
}: {
  certificate: Certificate;
}) {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full flex-col justify-between bg-bg-placeholder p-4 text-ink-primary"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border-crisp/40 pb-2">
        <span className="truncate font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-ink-secondary">
          {certificate.issuer}
        </span>
        <Award size={14} strokeWidth={1.75} className="shrink-0 text-ink-primary" />
      </div>

      <div className="my-2 flex flex-col gap-1">
        <p className="line-clamp-2 font-display text-lg uppercase leading-tight text-ink-primary">
          {certificate.title}
        </p>
        {certificate.role && (
          <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.04em] text-ink-secondary">
            {certificate.role}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border-crisp/40 pt-2">
        <span className="type-note-caption text-sm text-ink-primary">
          Muhammad Akmal Firmansyah
        </span>
        <span className="rounded-[2px] border border-border-crisp bg-bg-paper px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-ink-primary">
          CV VERIFIED
        </span>
      </div>
    </div>
  );
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);
  const dialogTitleId = useId();

  const tapeColor = CATEGORY_TAPE_STYLE[certificate.category];
  const verifyHref = certificate.credentialUrl;

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const isPointerOutsideDialog = (
    event: PointerEvent<HTMLDialogElement>,
    dialog: HTMLDialogElement
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const handleDialogPointerDown = (event: PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    pressedOutsideRef.current = isPointerOutsideDialog(event, dialog);
  };

  const handleDialogPointerUp = (event: PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pressedOutsideRef.current && isPointerOutsideDialog(event, dialog)) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  return (
    <>
      <motion.article
        variants={fadeUpItem}
        whileHover={paperHover}
        className="flex h-full flex-col overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card will-change-transform"
      >
        {/* Top Washi-Tape Year & Archive Index Row */}
        <div className="flex items-center justify-between gap-2 border-b border-border-crisp bg-bg-chrome-bar px-4 py-2">
          <span
            className={cn(
              "inline-flex items-center rounded-[2px] border border-border-crisp px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] tabular-nums text-ink-primary",
              tapeColor
            )}
          >
            ISSUED {certificate.date}
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] tabular-nums text-ink-secondary">
            {certificate.certNumber}
          </span>
        </div>

        {/* 16:10 Certificate Preview Well */}
        <button
          type="button"
          onClick={openModal}
          aria-label={`Preview certificate: ${certificate.title}`}
          className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b-[1.5px] border-border-crisp bg-bg-placeholder text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border-crisp"
        >
          {certificate.image ? (
            <Image
              src={certificate.image}
              alt={`${certificate.title} — ${certificate.issuer}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <EditorialCertificateFallback certificate={certificate} />
          )}
        </button>

        {/* Editorial Metadata Body */}
        <div className="flex flex-1 flex-col gap-2 p-5">
          <span className="inline-flex self-start rounded-[2px] border border-border-crisp bg-note-cream px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.05em] text-ink-primary">
            {certificate.category}
          </span>

          <h3 className="mt-1 font-sans text-base font-bold leading-snug text-ink-primary">
            {certificate.title}
          </h3>

          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-ink-secondary">
            {certificate.issuer}
          </p>

          {certificate.role && (
            <p className="text-sm leading-relaxed text-ink-secondary">
              {certificate.role}
            </p>
          )}

          {certificate.credentialId && (
            <p className="mt-auto pt-1 font-mono text-[11px] font-medium tabular-nums text-ink-secondary">
              ID: {certificate.credentialId}
            </p>
          )}
        </div>

        {/* Accessible Action Row (>= 44px touch targets) */}
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border-subtle bg-bg-paper/70 px-5 py-3.5">
          <button
            type="button"
            onClick={openModal}
            className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border-[1.5px] border-border-crisp bg-bg-surface-card px-3.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary hover:bg-bg-chrome-bar focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
          >
            <Eye size={14} strokeWidth={2} aria-hidden="true" />
            <span>PREVIEW</span>
          </button>

          {verifyHref && (
            <a
              href={verifyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-[6px] border-[1.5px] border-border-crisp bg-folder-yellow px-3.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary hover:bg-[#E5B625] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
            >
              <span>VERIFY</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.article>

      {/* Native Accessible Lightbox Modal (<dialog> via showModal) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
        {...({ closedby: "any" } as Record<string, string>)}
        className="cert-dialog m-auto w-[min(92vw,760px)] max-h-[90svh] overflow-y-auto rounded-[4px] border-[1.5px] border-border-crisp bg-bg-paper p-0 text-ink-primary shadow-pill-nav"
      >
        {/* Modal Chrome Header */}
        <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-border-crisp bg-bg-chrome-bar px-4 py-2 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={cn(
                "shrink-0 rounded-[2px] border border-border-crisp px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-ink-primary",
                tapeColor
              )}
            >
              {certificate.certNumber}
            </span>
            <span className="truncate font-mono text-[11px] font-bold uppercase tracking-[0.05em] text-ink-secondary">
              {certificate.category}
            </span>
          </div>

          <form method="dialog">
            <button
              type="submit"
              autoFocus
              aria-label="Close certificate preview"
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border-[1.5px] border-border-crisp bg-bg-surface-card px-3 font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary hover:bg-folder-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
            >
              <span>CLOSE</span>
              <X size={15} strokeWidth={2} aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Modal Body */}
        <div className="flex flex-col gap-5 p-4 sm:p-6">
          {certificate.image ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card">
              <Image
                src={certificate.image}
                alt={`${certificate.title} full certificate`}
                fill
                sizes="(max-width: 768px) 92vw, 720px"
                className="object-contain bg-bg-surface-card"
              />
            </div>
          ) : (
            <div className="rounded-[2px] border-[1.5px] border-border-crisp bg-bg-placeholder p-6">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-secondary">
                CV-VERIFIED CREDENTIAL RECORD
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-primary">
                This activity is documented in the official curriculum vitae; the
                scanned certificate image has not yet been uploaded to the
                repository.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <h1
              id={dialogTitleId}
              className="font-sans text-lg font-bold leading-snug text-ink-primary sm:text-xl"
            >
              {certificate.title}
            </h1>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.05em] text-ink-secondary">
              {certificate.issuer} · ISSUED {certificate.date}
              {certificate.validUntil
                ? ` · VALID UNTIL ${certificate.validUntil}`
                : ""}
            </p>
            {certificate.role && (
              <p className="type-body-regular text-ink-secondary">
                {certificate.role}
              </p>
            )}
            {certificate.credentialId && (
              <p className="font-mono text-xs font-bold tabular-nums text-ink-primary">
                CREDENTIAL ID: {certificate.credentialId}
              </p>
            )}
          </div>

          {verifyHref && (
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border-subtle pt-4">
              <a
                href={verifyHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] border-[1.5px] border-border-crisp bg-ink-primary px-5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-bg-surface-card hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-crisp"
              >
                <span>VERIFY OFFICIAL CREDENTIAL</span>
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
