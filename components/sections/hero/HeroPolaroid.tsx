"use client";

import { motion } from "framer-motion";
import { PolaroidFrame } from "@/components/ui/PolaroidFrame";
import { HERO_PROFILE } from "@/data/profile";
import { paperLiftSpring } from "@/lib/motion";

export function HeroPolaroid() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...paperLiftSpring, delay: 0.14 }}
      className="w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[348px]"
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
  );
}
