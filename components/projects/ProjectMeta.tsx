import type { Project } from "@/types";
import { statusLabels } from "@/data/projects";
import { cn } from "@/lib/utils";

export function StatusDot({ status, className }: { status: Project["status"]; className?: string }) {
  const tone =
    status === "live"
      ? "bg-emerald-400"
      : status === "in-development"
        ? "bg-signal"
        : status === "restricted" || status === "private"
          ? "bg-fg-dim"
          : "bg-sky-400";
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-[11px] tracking-wide text-fg-muted", className)}>
      <span className={cn("size-1.5 rounded-full", tone, status === "live" && "shadow-[0_0_0_3px_rgb(52_211_153/0.15)]")} />
      {statusLabels[status]}
    </span>
  );
}

export function ScopeTags({ scope, className }: { scope: Project["scope"]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {scope.map((s) => (
        <li key={s} className="rounded-full border border-line-strong px-2.5 py-0.5 text-[11px] text-fg-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}
