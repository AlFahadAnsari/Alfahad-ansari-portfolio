"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** A pipeline of steps where a "signal" walks through each stage in turn. */
export function WorkflowSteps({ steps, className }: { steps: string[]; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % (steps.length + 1)), 900);
    return () => clearInterval(id);
  }, [inView, reduce, steps.length]);

  return (
    <ol ref={ref} className={cn("grid gap-2 sm:grid-flow-col sm:auto-cols-fr", className)}>
      {steps.map((s, i) => {
        const done = reduce || i <= active;
        return (
          <li key={s} className="relative">
            <div
              className={cn(
                "h-full rounded-xl border p-4 transition-colors duration-500",
                done ? "border-signal/50 bg-signal-soft" : "border-line bg-ink-2/60",
              )}
            >
              <span className={cn("font-mono text-[10.5px] transition-colors", done ? "text-signal" : "text-fg-dim")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 text-[13px] leading-snug">{s}</p>
            </div>
            <div
              aria-hidden
              className={cn(
                "absolute top-0 left-4 h-0.5 rounded-full bg-signal transition-[width] duration-700",
                done ? "w-8" : "w-0",
              )}
            />
          </li>
        );
      })}
    </ol>
  );
}
