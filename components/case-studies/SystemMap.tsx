import type { SystemMap as SystemMapData } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Inputs → core → outputs chip diagram. A signal pulse travels along the
 * centre line. Collapses to a vertical flow on small screens / compact mode.
 */
export function SystemMap({ map, compact = false, className }: { map: SystemMapData; compact?: boolean; className?: string }) {
  const chip = "rounded-md border border-line-strong bg-ink-0/70 px-2.5 py-1.5 font-mono text-[11px] leading-tight text-fg-muted";

  return (
    <div
      role="img"
      aria-label={`${map.inputs.join(", ")} → ${map.core} → ${map.outputs.join(", ")}`}
      className={cn("relative rounded-2xl border border-line bg-ink-2/50 p-4", !compact && "md:p-6", className)}
    >
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 rounded-2xl opacity-40" />

      {/* Wide layout */}
      <div className={cn("relative hidden grid-cols-[1fr_40px_auto_40px_1fr] items-center", !compact && "md:grid")}>
        <Column items={map.inputs} chip={chip} side="in" />
        <Bus />
        <Core label={map.core} />
        <Bus reverse />
        <Column items={map.outputs} chip={cn(chip, "text-fg")} side="out" />
      </div>

      {/* Stacked layout */}
      <div className={cn("relative flex flex-col items-center gap-2", !compact && "md:hidden")}>
        <div className="flex flex-wrap justify-center gap-1.5">
          {map.inputs.map((i) => (
            <span key={i} className={chip}>
              {i}
            </span>
          ))}
        </div>
        <span className="h-5 w-px bg-signal/60" />
        <Core label={map.core} small={compact} />
        <span className="h-5 w-px bg-signal/60" />
        <div className="flex flex-wrap justify-center gap-1.5">
          {map.outputs.map((o) => (
            <span key={o} className={cn(chip, "text-fg")}>
              {o}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Column({ items, chip, side }: { items: string[]; chip: string; side: "in" | "out" }) {
  return (
    <ul className="relative flex flex-col gap-2">
      {items.map((it) => (
        <li key={it} className={cn("relative", chip, side === "in" ? "text-left" : "text-left")}>
          {it}
          <span
            aria-hidden
            className={cn("absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-fg-dim", side === "in" ? "-right-[3px]" : "-left-[3px]")}
          />
        </li>
      ))}
    </ul>
  );
}

function Bus({ reverse }: { reverse?: boolean }) {
  return (
    <div aria-hidden className="relative h-full">
      <span className={cn("absolute inset-y-3 w-px bg-line-strong", reverse ? "right-0" : "left-0")} />
      <span className="absolute top-1/2 right-0 left-0 h-px bg-signal/50" />
      <span
        className={cn(
          "absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_10px_2px_rgb(var(--signal-rgb)/0.6)]",
          "animate-[signal-x_1.8s_linear_infinite]",
        )}
      />
    </div>
  );
}

function Core({ label, small }: { label: string; small?: boolean }) {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-signal/60 bg-ink-1 text-center shadow-[0_0_40px_-8px_rgb(var(--signal-rgb)/0.45)]",
        small ? "px-3 py-2" : "px-4 py-3",
      )}
    >
      <span aria-hidden className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-signal" />
      <span className={cn("block font-medium whitespace-nowrap", small ? "text-xs" : "text-sm")}>{label}</span>
      <span className="mt-0.5 block font-mono text-[9px] tracking-[0.14em] text-fg-dim uppercase">engine</span>
    </div>
  );
}
