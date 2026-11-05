import type { Project } from "@/types";
import { statusLabels } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Designed stand-in for projects without a public screenshot (internal tools,
 * login-gated or not-yet-launched sites). Typographic, never a fake mockup.
 */
export function BrandPlate({ project: p, size = "md", className }: { project: Project; size?: "sm" | "md" | "lg"; className?: string }) {
  const host = (p.url ?? p.previewUrl)?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <div className={cn("relative isolate flex h-full w-full flex-col justify-between overflow-hidden bg-ink-2", size === "sm" ? "p-2.5" : "p-5", className)}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_85%_0%,rgb(var(--signal-rgb)/0.22),transparent_55%),radial-gradient(90%_70%_at_0%_100%,rgb(var(--signal-rgb)/0.08),transparent_60%)]" />
      <div aria-hidden className="grid-lines absolute inset-0 -z-10 opacity-40" />
      <div aria-hidden className="absolute inset-3 -z-10 rounded-xl border border-signal/15" />

      {size !== "sm" && (
        <span className="font-mono text-[10px] tracking-[0.16em] text-signal/80 uppercase">{p.kind ?? p.industry ?? "Project"}</span>
      )}
      <span
        className={cn(
          "serif-accent leading-[0.95] text-fg",
          size === "sm" ? "text-base" : size === "lg" ? "text-[clamp(2.5rem,6vw,5rem)]" : "text-[clamp(1.6rem,2.4vw,2.2rem)]",
        )}
      >
        {p.name}
      </span>
      {size !== "sm" && (
        <span className="flex items-center justify-between gap-3 font-mono text-[10px] text-fg-dim">
          <span className="truncate">{host ?? statusLabels[p.status]}</span>
          <span className="shrink-0 rounded-full border border-line-strong px-2 py-0.5">
            {p.status === "restricted" || p.group === "automation" ? "Internal" : p.status === "in-development" ? "In progress" : "Preview on request"}
          </span>
        </span>
      )}
    </div>
  );
}
