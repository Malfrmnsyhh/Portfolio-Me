"use client";

import type { PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { PolaroidFrame } from "@/components/ui/PolaroidFrame";
import { HERO_PROFILE } from "@/data/profile";
import { paperLiftSpring } from "@/lib/motion";

const TILT_SPRING = { stiffness: 260, damping: 24, mass: 0.7 } as const;

export function HeroPolaroid() {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, TILT_SPRING);
  const smoothY = useSpring(pointerY, TILT_SPRING);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    pointerX.set(Math.max(-0.5, Math.min(0.5, normX)));
    pointerY.set(Math.max(-0.5, Math.min(0.5, normY)));
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div className="w-full max-w-[260px] [perspective:900px] sm:max-w-[310px] lg:max-w-[348px]">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...paperLiftSpring, delay: 0.14 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="w-full will-change-transform"
      >
        <PolaroidFrame
          src={HERO_PROFILE.portrait.src}
          alt={HERO_PROFILE.portrait.alt}
          caption={HERO_PROFILE.portrait.caption}
          sticker={HERO_PROFILE.portrait.sticker}
          aspectRatio="4/5"
          tapeColor="yellow"
          tilt={-2}
          priority
          sizes="(max-width: 640px) 260px, (max-width: 1024px) 310px, 348px"
          imageClassName="object-cover object-top"
        />
      </motion.div>
    </div>
  );
}
