"use client";

import { Fragment, useState } from "react";
import { motion } from "motion/react";
import type { ArchitectureColumn } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Left-to-right system diagram (top-to-bottom on mobile).
 * Hovering a stage highlights it and the data flowing into it.
 */
export function ArchitectureDiagram({ columns, className }: { columns: ArchitectureColumn[]; className?: string }) {
  const [focus, setFocus] = useState<number | null>(null);

  return (
    <div
      role="img"
      aria-label={columns.map((c) => `${c.label}: ${c.nodes.join(", ")}`).join(" → ")}
      className={cn("flex flex-col items-stretch gap-0 md:flex-row md:items-center", className)}
      onPointerLeave={() => setFocus(null)}
    >
      {columns.map((col, i) => (
        <Fragment key={col.label}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            onPointerEnter={() => setFocus(i)}
            className={cn(
              "flex-1 rounded-2xl border p-4 transition-all duration-300",
              focus === i ? "border-signal/60 bg-signal-soft" : "border-line bg-ink-2/60",
              focus !== null && focus !== i && "opacity-50",
            )}
          >
            <p className="mb-3 font-mono text-[10.5px] tracking-[0.14em] text-fg-dim uppercase">
              {String(i + 1).padStart(2, "0")} · {col.label}
            </p>
            <ul className="space-y-2">
              {col.nodes.map((n) => (
                <li
                  key={n}
                  className="flex items-center gap-2.5 rounded-lg border border-line bg-ink-1 px-3 py-2.5 text-[13px]"
                >
                  <span className={cn("size-1.5 shrink-0 rounded-full", i === columns.length - 1 ? "bg-signal" : "bg-fg-muted")} />
                  {n}
                </li>
              ))}
            </ul>
          </motion.div>

          {i < columns.length - 1 && (
            <div aria-hidden className="flex h-10 items-center justify-center md:h-auto md:w-14">
              <svg viewBox="0 0 56 24" className="hidden h-6 w-14 md:block">
                <line x1="2" y1="12" x2="46" y2="12" stroke="var(--signal)" strokeWidth="1.5" className="flow-line" />
                <path d="M46 7 L54 12 L46 17" fill="none" stroke="var(--signal)" strokeWidth="1.5" />
              </svg>
              <svg viewBox="0 0 24 40" className="h-10 w-6 md:hidden">
                <line x1="12" y1="2" x2="12" y2="30" stroke="var(--signal)" strokeWidth="1.5" className="flow-line" />
                <path d="M7 30 L12 38 L17 30" fill="none" stroke="var(--signal)" strokeWidth="1.5" />
              </svg>
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
