"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { liveAutomations, projectedAutomations, impactTotals } from "@/data/automation";
import { Counter } from "@/components/animations/Counter";
import { Reveal } from "@/components/animations/Reveal";
import { formatNumber, formatRupees } from "@/lib/utils/format";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";
import { cn } from "@/lib/utils";

interface BarDatum {
  key: string;
  label: string;
  value: number;
  detail: string;
}

/**
 * Ranked horizontal bars, single series → one hue, no legend (the title names it).
 * Bars ≤ 24px, 4px rounded tip, square at the baseline, value at the tip,
 * hover/focus tooltip, and a table view for screen readers / exact values.
 */
function RankedBars({
  data,
  max,
  title,
  projected = false,
}: {
  data: BarDatum[];
  max: number;
  title: string;
  projected?: boolean;
}) {
  const [active, setActive] = useState<string | null>(null);
  const [asTable, setAsTable] = useState(false);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t));

  return (
    <figure>
      <figcaption className="mb-6 flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium">{title}</span>
        <button
          type="button"
          onClick={() => setAsTable((v) => !v)}
          className="font-mono text-[10.5px] tracking-[0.12em] text-fg-dim uppercase underline-offset-4 hover:text-fg hover:underline"
        >
          {asTable ? "View chart" : "View table"}
        </button>
      </figcaption>

      {asTable ? (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-line text-left text-fg-dim">
              <th className="py-2 font-normal">Tool</th>
              <th className="py-2 text-right font-normal">Hours / month</th>
              <th className="hidden py-2 pl-4 text-right font-normal sm:table-cell">Detail</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.key} className="border-b border-line">
                <td className="py-2.5">{d.label}</td>
                <td className="tabular py-2.5 text-right">{formatNumber(d.value)}</td>
                <td className="hidden py-2.5 pl-4 text-right text-fg-dim sm:table-cell">{d.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="relative">
          {/* Gridlines */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-14 left-0 sm:left-[38%]">
            {ticks.map((t) => (
              <span key={t} className="absolute inset-y-0 w-px bg-line" style={{ left: `${(t / max) * 100}%` }} />
            ))}
          </div>

          <ul className="relative space-y-1">
            {data.map((d, i) => {
              const pct = (d.value / max) * 100;
              const isActive = active === d.key;
              return (
                <li
                  key={d.key}
                  tabIndex={0}
                  onPointerEnter={() => setActive(d.key)}
                  onPointerLeave={() => setActive(null)}
                  onFocus={() => setActive(d.key)}
                  onBlur={() => setActive(null)}
                  aria-label={`${d.label}: ${d.value} hours per month. ${d.detail}`}
                  className="group relative grid grid-cols-1 gap-2 rounded-md py-2.5 outline-none sm:grid-cols-[38%_1fr] sm:items-center sm:gap-0"
                >
                  <span className={cn("pr-4 text-sm transition-colors", isActive ? "text-fg" : "text-fg-muted")}>{d.label}</span>
                  <span className="relative flex h-6 items-center pr-14">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                      transition={{ duration: 1.4, ease: EASE_OUT_EXPO, delay: 0.15 + i * 0.1 }}
                      className={cn(
                        "relative block h-[18px] rounded-r-[4px] transition-opacity",
                        projected ? "border border-signal/70 bg-signal-soft" : "bg-signal",
                        active && !isActive && "opacity-40",
                      )}
                    >
                      <span className="tabular absolute top-1/2 left-full ml-2.5 -translate-y-1/2 text-sm whitespace-nowrap text-fg">
                        {formatNumber(d.value)}
                        <span className="text-fg-dim"> h</span>
                      </span>
                    </motion.span>
                  </span>

                  {/* Tooltip */}
                  <span
                    role="tooltip"
                    className={cn(
                      "pointer-events-none absolute right-0 bottom-full z-10 mb-1 rounded-lg border border-line-strong bg-ink-2 px-3 py-2 text-xs shadow-xl transition-all duration-200",
                      isActive ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
                    )}
                  >
                    <span className="block font-medium text-fg">{d.label}</span>
                    <span className="mt-0.5 block text-fg-muted">{d.detail}</span>
                  </span>
                </li>
              );
            })}
          </ul>

          {/* Axis */}
          <div aria-hidden className="relative mt-3 h-4 sm:ml-[38%]">
            <div className="absolute inset-y-0 right-14 left-0">
              {ticks.map((t) => (
                <span
                  key={t}
                  className="tabular absolute -translate-x-1/2 font-mono text-[10px] text-fg-dim"
                  style={{ left: `${(t / max) * 100}%` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

export function ImpactDashboard() {
  const tools: BarDatum[] = [...liveAutomations]
    .sort((a, b) => b.impact.hoursPerMonth - a.impact.hoursPerMonth)
    .map((a) => ({
      key: a.slug,
      label: a.name,
      value: a.impact.hoursPerMonth,
      detail: `${formatNumber(a.impact.hoursPerYear)} hrs/yr · ${a.impact.fte} FTE · ${formatRupees(a.impact.costPerMonth)}/mo`,
    }));

  const departments: BarDatum[] = impactTotals.departments.map((d) => ({
    key: d.name,
    label: d.name,
    value: d.hours,
    detail: `${d.tools} live tool${d.tools > 1 ? "s" : ""} · ${Math.round((d.hours / impactTotals.hoursPerMonth) * 100)}% of total`,
  }));

  const projected: BarDatum[] = projectedAutomations.map((a) => ({
    key: a.slug,
    label: a.name,
    value: a.impact.hoursPerMonth,
    detail: a.impact.calculation.replace("Projected: ", ""),
  }));

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-ink-1">
      {/* Report header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 md:px-10">
        <p className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-fg-muted uppercase">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
            <span className="relative size-2 rounded-full bg-emerald-400" />
          </span>
          Impact report · Live tools
        </p>
        <p className="font-mono text-[11px] tracking-[0.1em] text-fg-dim">Source: TSL Automation Centre</p>
      </div>

      {/* Headline + tiles */}
      <div className="grid border-b border-line lg:grid-cols-12">
        <div className="border-b border-line p-6 md:p-10 lg:col-span-6 lg:border-r lg:border-b-0">
          <p className="text-sm text-fg-muted">Team hours saved every month</p>
          <p className="mt-4 flex items-baseline gap-3">
            <Counter
              value={impactTotals.hoursPerMonth}
              className="text-[clamp(5rem,13vw,11rem)] leading-[0.85] font-semibold tracking-[-0.06em] text-fg"
            />
            <span className="text-2xl font-medium text-fg-muted md:text-3xl">hrs</span>
          </p>
          {/* Each slot = one full-time person-month (160 hrs) */}
          <div className="mt-8 grid grid-cols-3 gap-[2px]" aria-hidden>
            {[0, 1, 2].map((slot) => {
              const fill = Math.min(1, Math.max(0, impactTotals.hoursPerMonth / 160 - slot));
              return (
                <div key={slot} className="h-2 overflow-hidden rounded-full bg-ink-3">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${fill * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay: 0.3 + slot * 0.5 }}
                    className="h-full rounded-full bg-signal"
                  />
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-fg-dim">
            Each bar is one full-time person-month (160 hrs). 322 hrs ≈ {impactTotals.fte} FTE of capacity handed back
            to real work. Capacity, not headcount.
          </p>
        </div>

        <dl className="grid grid-cols-2 lg:col-span-6">
          {[
            { label: "Hours saved per year", value: impactTotals.hoursPerYear, suffix: "" },
            { label: "Capacity freed (FTE)", value: impactTotals.fte, decimals: 2, suffix: "" },
            { label: "Monthly running cost", value: impactTotals.costPerMonth, prefix: "₹", suffix: "" },
            { label: "Live tools", value: impactTotals.liveTools, suffix: "" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={cn("p-6 md:p-8", i % 2 === 0 && "border-r border-line", i < 2 && "border-b border-line")}
            >
              <dt className="text-sm text-fg-muted">{s.label}</dt>
              <dd className="mt-3 text-[clamp(2rem,4vw,3.25rem)] leading-none font-semibold tracking-[-0.04em]">
                <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Charts */}
      <div className="grid gap-12 p-6 md:p-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <RankedBars data={tools} max={160} title="Hours saved per month, by tool" />
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <RankedBars data={departments} max={200} title="Hours saved per month, by department" />
        </Reveal>
      </div>

      {/* Projected, kept apart */}
      <div className="border-t border-dashed border-line-strong bg-ink-0/40 p-6 md:p-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-signal/40 px-3 py-1 font-mono text-[10.5px] tracking-[0.14em] text-signal uppercase">
              In development · projected
            </p>
            <p className="mt-5 text-xl leading-snug font-medium tracking-tight">
              +{impactTotals.projectedHoursPerMonth} hrs / month ({impactTotals.projectedFte} FTE) once these ship.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fg-dim">
              Projections are never added to the totals above. They only count once a tool is live and measured.
            </p>
          </div>
          <div className="lg:col-span-7">
            <RankedBars data={projected} max={16} title="Projected hours per month" projected />
          </div>
        </div>
      </div>
    </div>
  );
}
