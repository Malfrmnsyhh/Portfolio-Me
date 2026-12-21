"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import type { PolaroidTapeColor } from "@/components/ui/PolaroidFrame";
import { noteTilt } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type ContactCodeVariant = "python" | "json";

export interface ContactCodePolaroidProps {
  variant: ContactCodeVariant;
  tilt?: number;
  className?: string;
}

const TAPE_CLASSES: Record<Exclude<PolaroidTapeColor, "none">, string> = {
  yellow: "bg-note-yellow",
  blue: "bg-note-blue",
  mint: "bg-note-mint",
  pink: "bg-note-pink",
};

const RAW_SNIPPETS: Record<ContactCodeVariant, string> = {
  python: `# whoami.py
def get_akmal():
  return {
    "name": "Akmal",
    "role": ["Full-Stack", "ML"],
    "base": "Surabaya, ID",
    "available": True,
  }

emit(get_akmal())`,
  json: `{
  "status": "200 OK",
  "handle": "@malfrmnsyhh",
  "stack": ["Next.js", "Python"],
  "values": ["clean", "shipped"],
  "reply": "fast",
  "ready_to_build": true
}`,
};

const VARIANT_META: Record<
  ContactCodeVariant,
  {
    filename: string;
    caption: string;
    tapeColor: Exclude<PolaroidTapeColor, "none">;
    statusPill?: string;
  }
> = {
  python: {
    filename: "whoami.py",
    caption: "whoami.py · desk logic",
    tapeColor: "blue",
  },
  json: {
    filename: "profile.json",
    caption: "200 OK · ready to ship",
    tapeColor: "mint",
    statusPill: "200 OK",
  },
};

function PythonHighlightedCode() {
  return (
    <code>
      <span className="text-[#A1A1AA]"># whoami.py</span>
      {"\n"}
      <span className="text-note-pink">def</span>{" "}
      <span className="text-note-blue">get_akmal</span>
      <span className="text-[#D4D4D8]">():</span>
      {"\n"}
      {"  "}
      <span className="text-note-pink">return</span>{" "}
      <span className="text-[#D4D4D8]">{"{"}</span>
      {"\n"}
      {"    "}
      <span className="text-note-blue">&quot;name&quot;</span>
      <span className="text-[#D4D4D8]">: </span>
      <span className="text-note-mint">&quot;Akmal&quot;</span>
      <span className="text-[#D4D4D8]">,</span>
      {"\n"}
      {"    "}
      <span className="text-note-blue">&quot;role&quot;</span>
      <span className="text-[#D4D4D8]">: [</span>
      <span className="text-note-mint">&quot;Full-Stack&quot;</span>
      <span className="text-[#D4D4D8]">, </span>
      <span className="text-note-mint">&quot;ML&quot;</span>
      <span className="text-[#D4D4D8]">],</span>
      {"\n"}
      {"    "}
      <span className="text-note-blue">&quot;base&quot;</span>
      <span className="text-[#D4D4D8]">: </span>
      <span className="text-note-mint">&quot;Surabaya, ID&quot;</span>
      <span className="text-[#D4D4D8]">,</span>
      {"\n"}
      {"    "}
      <span className="text-note-blue">&quot;available&quot;</span>
      <span className="text-[#D4D4D8]">: </span>
      <span className="text-note-yellow">True</span>
      <span className="text-[#D4D4D8]">,</span>
      {"\n"}
      {"  "}
      <span className="text-[#D4D4D8]">{"}"}</span>
      {"\n\n"}
      <span className="text-note-blue">emit</span>
      <span className="text-[#D4D4D8]">(</span>
      <span className="text-note-blue">get_akmal</span>
      <span className="text-[#D4D4D8]">())</span>
    </code>
  );
}

function JsonHighlightedCode() {
  return (
    <code>
      <span className="text-[#D4D4D8]">{"{"}</span>
      {"\n"}
      {"  "}
      <span className="text-note-blue">&quot;status&quot;</span>
      <span className="text-[#D4D4D8]">: </span>
      <span className="text-note-mint">&quot;200 OK&quot;</span>
      <span className="text-[#D4D4D8]">,</span>
      {"\n"}
      {"  "}
      <span className="text-note-blue">&quot;handle&quot;</span>
      <span className="text-[#D4D4D8]">: </span>
      <span className="text-note-mint">&quot;@malfrmnsyhh&quot;</span>
      <span className="text-[#D4D4D8]">,</span>
      {"\n"}
      {"  "}
      <span className="text-note-blue">&quot;stack&quot;</span>
      <span className="text-[#D4D4D8]">: [</span>
      <span className="text-note-mint">&quot;Next.js&quot;</span>
      <span className="text-[#D4D4D8]">, </span>
      <span className="text-note-mint">&quot;Python&quot;</span>
      <span className="text-[#D4D4D8]">],</span>
      {"\n"}
      {"  "}
      <span className="text-note-blue">&quot;values&quot;</span>
      <span className="text-[#D4D4D8]">: [</span>
      <span className="text-note-mint">&quot;clean&quot;</span>
      <span className="text-[#D4D4D8]">, </span>
      <span className="text-note-mint">&quot;shipped&quot;</span>
      <span className="text-[#D4D4D8]">],</span>
      {"\n"}
      {"  "}
      <span className="text-note-blue">&quot;reply&quot;</span>
      <span className="text-[#D4D4D8]">: </span>
      <span className="text-note-mint">&quot;fast&quot;</span>
      <span className="text-[#D4D4D8]">,</span>
      {"\n"}
      {"  "}
      <span className="text-note-blue">&quot;ready_to_build&quot;</span>
      <span className="text-[#D4D4D8]">: </span>
      <span className="text-note-yellow">true</span>
      {"\n"}
      <span className="text-[#D4D4D8]">{"}"}</span>
    </code>
  );
}

export function ContactCodePolaroid({
  variant,
  tilt = -3,
  className,
}: ContactCodePolaroidProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const meta = VARIANT_META[variant];
  const tiltProps = noteTilt(tilt);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(RAW_SNIPPETS[variant]);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1600);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <motion.figure
      initial={tiltProps.initial}
      whileHover={tiltProps.whileHover}
      whileTap={tiltProps.whileTap}
      className={cn(
        "group relative w-full rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card p-3 pb-4 shadow-paper will-change-transform",
        className
      )}
    >
      {/* Pastel Washi-Tape Strip */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] border border-border-crisp/80 opacity-95 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:-rotate-1",
          TAPE_CLASSES[meta.tapeColor]
        )}
      />

      {/* 4:3 Mini Code-Window Screen */}
      <div className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-none border border-border-crisp bg-folder-dark text-[#F4F4F5]">
        {/* Retro Window Header Bar */}
        <div className="flex items-center justify-between gap-1.5 border-b border-[#323238] bg-[#222226] px-2.5 py-1">
          <div className="flex min-w-0 items-center gap-1.5">
            <span
              aria-hidden="true"
              className="flex shrink-0 items-center gap-1"
            >
              <span className="h-2 w-2 rounded-full bg-chrome-red" />
              <span className="h-2 w-2 rounded-full bg-chrome-yellow" />
              <span className="h-2 w-2 rounded-full bg-chrome-green" />
            </span>
            <span className="truncate font-mono text-[10px] font-semibold tracking-[0.04em] text-[#D4D4D8]">
              {meta.filename}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {meta.statusPill && (
              <span className="rounded-[2px] bg-note-mint px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none text-ink-primary">
                {meta.statusPill}
              </span>
            )}

            <button
              type="button"
              onClick={handleCopy}
              aria-label={`Copy ${meta.filename} code snippet`}
              className="inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-[3px] border border-[#3F3F46] bg-[#27272A] px-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.04em] text-[#E4E4E7] transition-colors duration-150 hover:border-note-yellow hover:text-note-yellow focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-note-yellow"
            >
              {copied ? (
                <>
                  <Check size={10} strokeWidth={2.5} aria-hidden="true" />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy size={10} strokeWidth={2} aria-hidden="true" />
                  <span className="sr-only">Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Highlighted Code Body */}
        <pre className="flex flex-1 items-center overflow-hidden px-3 py-2 text-left font-mono text-[10.5px] leading-[1.45] sm:text-[11px] xl:text-[10.5px]">
          {variant === "python" ? (
            <PythonHighlightedCode />
          ) : (
            <JsonHighlightedCode />
          )}
        </pre>
      </div>

      {/* Handwritten Polaroid Chin Caption */}
      <figcaption className="mt-3 flex min-h-6 items-center justify-between gap-2">
        <span className="type-note-caption text-ink-primary">
          {meta.caption}
        </span>
      </figcaption>
    </motion.figure>
  );
}
