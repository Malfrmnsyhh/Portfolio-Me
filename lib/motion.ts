import type { TargetAndTransition, Transition, Variants } from "framer-motion";

/**
 * Portfolio v3 — Tactile Digital Scrapbook Motion Presets
 *
 * Rules:
 * - Single motion engine: Framer Motion only.
 * - Compositor-only properties (`transform`, `opacity`) to avoid layout thrash.
 * - Respects `<MotionConfig reducedMotion="user">` wrapped at root Providers.
 */

export const tactileSpring: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 28,
  mass: 0.8,
};

export const paperLiftSpring: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 26,
  mass: 0.9,
};

export const paperHover: TargetAndTransition = {
  y: -3,
  scale: 1.01,
  transition: paperLiftSpring,
};

export const paperTap: TargetAndTransition = {
  y: 0,
  scale: 0.985,
  transition: tactileSpring,
};

export const buttonHover: TargetAndTransition = {
  y: -2,
  transition: tactileSpring,
};

export const buttonTap: TargetAndTransition = {
  y: 0,
  scale: 0.98,
  transition: tactileSpring,
};

/**
 * Generates compositor-only organic micro-tilt states for sticky notes & Polaroids.
 * Hover subtly straightens and lifts the paper artifact without causing layout shifts.
 */
export function noteTilt(baseTilt = 0): {
  initial: TargetAndTransition;
  whileHover: TargetAndTransition;
  whileTap: TargetAndTransition;
} {
  const hoverRotate =
    baseTilt === 0 ? -1 : baseTilt > 0 ? Math.max(0, baseTilt - 1) : Math.min(0, baseTilt + 1);

  return {
    initial: { rotate: baseTilt },
    whileHover: {
      y: -4,
      rotate: hoverRotate,
      scale: 1.015,
      transition: paperLiftSpring,
    },
    whileTap: {
      y: -1,
      rotate: baseTilt,
      scale: 0.99,
      transition: tactileSpring,
    },
  };
}

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const viewportOnce = {
  once: true,
  amount: 0.15,
} as const;
