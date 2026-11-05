"use client";

import { motion } from "motion/react";
import { Fragment, type ElementType, type ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";
import { cn } from "@/lib/utils";

type Segment = string | { text: string; className?: string };

interface SplitTextProps {
  /** Plain text, or segments so individual words can be styled (e.g. serif accent). */
  text: Segment | Segment[];
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of on scroll into view. */
  immediate?: boolean;
  children?: ReactNode;
}

/**
 * Word-by-word masked reveal. Words slide up from behind a clip mask.
 * Words stay real inline text (space-separated), so screen readers and crawlers read the sentence normally.
 */
export function SplitText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  stagger = 0.05,
  immediate = false,
}: SplitTextProps) {
  const segments = (Array.isArray(text) ? text : [text]).map((s) =>
    typeof s === "string" ? { text: s, className: undefined } : s,
  );
  const words = segments.flatMap((seg) =>
    seg.text
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ w, className: seg.className })),
  );

  const trigger = immediate
    ? { animate: "show" as const }
    : { whileInView: "show" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag className={className}>
      <motion.span
        initial="hidden"
        {...trigger}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
        className="inline"
      >
        {words.map(({ w, className: wc }, i) => (
          <Fragment key={`${w}-${i}`}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className={cn("inline-block will-change-transform", wc)}
                variants={{
                  hidden: { y: "110%", rotate: 4 },
                  show: { y: "0%", rotate: 0, transition: { duration: 0.8, ease: EASE_OUT_EXPO } },
                }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}
