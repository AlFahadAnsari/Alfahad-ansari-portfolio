import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { BrowserFrame } from "./Frames";
import { StatusDot } from "./ProjectMeta";
import { SystemMap } from "@/components/case-studies/SystemMap";
import { Reveal } from "@/components/animations/Reveal";
import { ClipReveal } from "@/components/animations/ClipReveal";
import { cn } from "@/lib/utils";

/**
 * Metric-led case cards. Each card sticks a little lower than the last, so they
 * stack like a deck as you scroll, on phones and desktops alike. Small screens
 * get a compact card (no bullet list / stack chips) so it fits the viewport.
 */
export function SelectedWork({ items }: { items: Project[] }) {
  return (
    <ol className="relative space-y-6 lg:space-y-10">
      {items.map((p, i) => (
        <li
          key={p.slug}
          className="motion-safe:sticky"
          style={{ top: `calc(4.75rem + ${i * 10}px)` }}
        >
          <Reveal y={40}>
            <WorkCard project={p} index={i} total={items.length} />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

function WorkCard({ project: p, index, total }: { project: Project; index: number; total: number }) {
  const showSystem = Boolean(p.system) && (p.group === "automation" || !p.images?.desktop);
  const visualFirst = index % 2 === 1;

  return (
    <article data-spotlight className="spotlight overflow-hidden rounded-3xl border border-line bg-ink-1 shadow-[0_-24px_60px_-30px_rgb(0_0_0/0.9)]">
      <div className="grid gap-5 p-5 md:gap-8 md:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
        {/* Content */}
        <div className={cn("flex flex-col lg:col-span-5", visualFirst && "lg:order-2")}>
          <p className="font-mono text-[10.5px] tracking-[0.14em] text-signal uppercase">
            Selected work {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            {p.kind && <span className="text-fg-dim"> · {p.kind}</span>}
          </p>
          <h3 className="mt-4 text-[clamp(2rem,3.6vw,3.25rem)] leading-[0.95] font-semibold tracking-[-0.045em]">{p.name}</h3>
          <p className="mt-4 line-clamp-2 leading-relaxed text-fg-muted md:line-clamp-3 lg:line-clamp-none">{p.summary}</p>

          {p.metrics && (
            <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-line py-4 lg:mt-7 lg:py-5">
              {p.metrics.slice(0, 3).map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd className="text-[clamp(1.5rem,2.4vw,2.1rem)] leading-none font-semibold tracking-[-0.04em] text-signal">{m.value}</dd>
                  <p aria-hidden className="mt-2 text-xs leading-snug text-fg-dim">
                    {m.label}
                  </p>
                </div>
              ))}
            </dl>
          )}

          {p.highlights && (
            <ul className="mt-6 hidden space-y-2.5 lg:block">
              {p.highlights.map((h) => (
                <li key={h} className="grid grid-cols-[14px_1fr] gap-2.5 text-sm leading-relaxed text-fg-muted">
                  <span className="mt-[0.7em] h-px bg-signal" />
                  {h}
                </li>
              ))}
            </ul>
          )}

          {p.stack && (
            <ul className="mt-6 hidden flex-wrap gap-1.5 lg:flex">
              {p.stack.map((s) => (
                <li key={s} className="rounded-md border border-line bg-ink-2 px-2 py-1 font-mono text-[10.5px] text-fg-muted">
                  {s}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 lg:pt-8">
            <Link
              href={`/projects/${p.slug}`}
              className="btn-shine group inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2.5 text-[13px] font-medium text-ink-0 transition-colors hover:bg-signal"
            >
              Read the case study
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            {p.url && (
              <a href={p.url} target="_blank" rel="noreferrer" className="hidden items-center gap-1.5 text-[13px] text-fg-muted hover:text-fg sm:inline-flex">
                {p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} <ArrowUpRight className="size-3.5" />
              </a>
            )}
            <StatusDot status={p.status} className="ml-auto" />
          </div>
        </div>

        {/* Visual */}
        <div className={cn("flex flex-col justify-center gap-4 lg:col-span-7", visualFirst && "lg:order-1")}>
          {showSystem ? (
            <>
              <SystemMap map={p.system!} />
              {p.automationSlug && <ImpactNote project={p} />}
            </>
          ) : p.images?.desktop ? (
            <Link href={`/projects/${p.slug}`} data-cursor="View" className="group block overflow-hidden rounded-xl">
              <div className="transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]">
                <ClipReveal>
                  <BrowserFrame src={p.images.desktop} alt={`${p.name} homepage`} url={p.url} sizes="(min-width: 1024px) 55vw, 100vw" />
                </ClipReveal>
              </div>
            </Link>
          ) : null}
          {p.system && !showSystem && <SystemMap map={p.system} compact className="hidden lg:block" />}
        </div>
      </div>
    </article>
  );
}

function ImpactNote({ project }: { project: Project }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[10.5px] tracking-wide text-fg-dim">
      <span className="size-1.5 rounded-full bg-emerald-400" />
      {project.status === "live" ? "Live internal tool · figures from the TSL Automation Centre" : "In development · projected figures"}
    </p>
  );
}
