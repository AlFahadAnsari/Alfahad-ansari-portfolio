"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";

/** Media reveal: the frame opens from a rounded inset as it enters the viewport. */
export function ClipReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(14% 10% 14% 10% round 24px)", scale: 1.04 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 14px)", scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
    >
      {children}
    </motion.div>
  );
}
