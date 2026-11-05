"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { formatNumber } from "@/lib/utils/format";

interface CounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
  /** IntersectionObserver margin; use "0px" for numbers that sit at the fold. */
  viewMargin?: `${number}px ${number}px ${number}px ${number}px` | `${number}px ${number}px ${number}% ${number}px`;
}

/** Counts up to `value` when scrolled into view. Renders the final value for SSR / reduced motion. */
export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 2.2,
  className,
  viewMargin = "0px 0px -15% 0px",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: viewMargin });
  const reduce = useReducedMotion();

  // After hydration, park the number at zero until it scrolls into view.
  useEffect(() => {
    const node = ref.current;
    if (node && !reduce && !inView) node.textContent = `${prefix}${formatNumber(0, decimals)}${suffix}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on mount
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = `${prefix}${formatNumber(v, decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${formatNumber(value, decimals)}${suffix}`}>
      {`${prefix}${formatNumber(value, decimals)}${suffix}`}
    </span>
  );
}
