"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

export interface CountUpNumberProps {
  value: string;
  duration?: number;
  className?: string;
}

function parseMetricValue(raw: string): { target: number; suffix: string } | null {
  const match = raw.trim().match(/^(\d+)(.*)$/);
  if (!match) return null;
  const target = Number.parseInt(match[1], 10);
  if (Number.isNaN(target)) return null;
  return { target, suffix: match[2] ?? "" };
}

export function CountUpNumber({
  value,
  duration = 1.05,
  className,
}: CountUpNumberProps) {
  const parsed = parseMetricValue(value);
  const target = parsed?.target ?? null;
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    if (target === null || prefersReducedMotion || !isInView) return;

    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayNumber(Math.round(latest));
      },
    });

    return () => {
      controls.stop();
    };
  }, [duration, isInView, target, prefersReducedMotion]);

  if (!parsed || prefersReducedMotion) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} aria-label={value} className={className}>
      <span aria-hidden="true">
        {displayNumber}
        {parsed.suffix}
      </span>
    </span>
  );
}
