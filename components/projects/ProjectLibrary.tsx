"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectCategory } from "@/types";
import { categoryLabels } from "@/data/projects";
import { StatusDot } from "./ProjectMeta";
import { SystemMap } from "@/components/case-studies/SystemMap";
import { BrandPlate } from "./BrandPlate";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";
import { cn } from "@/lib/utils";

type Filter = ProjectCategory | "all";

const FILTERS: Filter[] = [
  "all",
  "client-websites",
  "ecommerce",
  "business-automation",
  "ai-tools",
  "internal-products",
  "saas-web-apps",
  "personal",
];

/** Filterable card grid: screenshot, system map or monogram + kind, summary, metrics/stack. */
export function ProjectLibrary({ items, filters = true }: { items: Project[]; filters?: boolean }) {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c = { all: items.length } as Record<Filter, number>;
    FILTERS.slice(1).forEach((f) => (c[f] = items.filter((p) => p.categories.includes(f as ProjectCategory)).length));
    return c;
  }, [items]);

  const visible = filter === "all" ? items : items.filter((p) => p.categories.includes(filter));

  return (
    <div>
      {filters && (
        <div role="toolbar" aria-label="Filter projects" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {FILTERS.filter((f) => counts[f] > 0).map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "relative isolate shrink-0 rounded-full border px-4 py-2 text-[13px] transition-colors",
                active ? "border-fg text-ink-0" : "border-line-strong text-fg-muted hover:border-fg-dim hover:text-fg",
              )}
            >
              {active && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-fg"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              {categoryLabels[f]}
              <sup className={cn("ml-1 font-mono text-[10px]", active ? "text-ink-0/60" : "text-fg-dim")}>{counts[f]}</sup>
            </button>
          );
        })}
      </div>
      )}

      <motion.ul layout className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", filters && "mt-8")}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: Math.min(i * 0.02, 0.3) }}
            >
              <ProjectCard project={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      data-cursor="Open"
      data-spotlight
      className="spotlight group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-1 transition-colors hover:border-line-strong"
    >
      {/* Visual */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink-2">
        {p.images?.desktop ? (
          <>
            <div className="flex h-7 items-center gap-1.5 border-b border-line bg-ink-1 px-3">
              <span className="size-2 rounded-full bg-ink-3" />
              <span className="size-2 rounded-full bg-ink-3" />
              <span className="size-2 rounded-full bg-ink-3" />
              {p.url && (
                <span className="ml-3 truncate font-mono text-[9.5px] text-fg-dim">{p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
              )}
            </div>
            <div className="relative h-[calc(100%-1.75rem)]">
              <Image
                src={p.images.desktop}
                alt={`${p.name} homepage`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
          </>
        ) : p.system ? (
          <div className="flex h-full items-center p-4">
            <SystemMap map={p.system} compact className="w-full border-0 bg-transparent p-0" />
          </div>
        ) : (
          <BrandPlate project={p} />
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg leading-tight font-medium tracking-tight transition-colors group-hover:text-signal">{p.name}</h3>
          <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-fg-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
        </div>
        <p className="mt-1 text-[13px] text-signal">
          {p.kind ?? p.industry}
          <span className="text-fg-dim"> · {p.scope.join(" + ")}</span>
        </p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-fg-muted">{p.summary}</p>

        <div className="mt-auto pt-5">
          {p.metrics ? (
            <dl className="grid grid-cols-2 gap-3 border-t border-line pt-4">
              {p.metrics.slice(0, 2).map((m) => (
                <div key={m.label}>
                  <dd className="text-xl leading-none font-semibold tracking-[-0.03em] text-signal">{m.value}</dd>
                  <dt className="mt-1.5 text-[11px] leading-snug text-fg-dim">{m.label}</dt>
                </div>
              ))}
            </dl>
          ) : p.stack?.length ? (
            <ul className="flex flex-wrap gap-1.5 border-t border-line pt-4">
              {p.stack.slice(0, 4).map((s) => (
                <li key={s} className="rounded-md bg-ink-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted">
                  {s}
                </li>
              ))}
              {p.stack.length > 4 && <li className="px-1 font-mono text-[10px] text-fg-dim">+{p.stack.length - 4}</li>}
            </ul>
          ) : (
            <div className="border-t border-line pt-4">
              <StatusDot status={p.status} />
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
