import type { Automation } from "@/types";
import { formatNumber, formatRupees } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

/** Four-number impact summary for a single automation. */
export function ImpactStrip({ automation, className }: { automation: Automation; className?: string }) {
  const { impact, status } = automation;
  const projected = status === "in-development";
  const items = [
    { label: projected ? "Projected hrs / month" : "Hours saved / month", value: formatNumber(impact.hoursPerMonth) },
    { label: projected ? "Projected hrs / year" : "Hours saved / year", value: formatNumber(impact.hoursPerYear) },
    { label: "FTE capacity", value: String(impact.fte) },
    { label: "Running cost / month", value: formatRupees(impact.costPerMonth) },
  ];
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line", className)}>
      <dl className="grid grid-cols-2 md:grid-cols-4">
        {items.map((it, i) => (
          <div
            key={it.label}
            className={cn(
              "border-line p-5",
              i % 2 === 0 && "border-r",
              i < 2 && "border-b md:border-b-0",
              i === 1 && "md:border-r",
              i === 2 && "md:border-r",
            )}
          >
            <dt className="text-xs text-fg-dim">{it.label}</dt>
            <dd className={cn("mt-2 text-3xl font-semibold tracking-[-0.04em]", i === 0 && !projected && "text-signal")}>
              {it.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-line bg-ink-2/40 px-5 py-3 font-mono text-[11px] text-fg-dim">
        {impact.calculation} · 1 FTE = 160 hrs / month
      </p>
    </div>
  );
}
