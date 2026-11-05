import { cn } from "@/lib/utils";

/** Side-by-side manual vs. automated workflow. */
export function BeforeAfter({ before, after, className }: { before: string[]; after: string[]; className?: string }) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2", className)}>
      <div className="rounded-2xl border border-line bg-ink-2/40 p-5">
        <p className="mb-4 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-fg-dim uppercase">
          <span className="size-1.5 rounded-full bg-fg-dim" /> Before · manual
        </p>
        <ol className="space-y-2.5">
          {before.map((s, i) => (
            <li key={s} className="grid grid-cols-[22px_1fr] gap-2 text-sm text-fg-muted">
              <span className="font-mono text-[11px] text-fg-dim">{i + 1}.</span>
              <span className="line-through decoration-fg-dim/40">{s}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="rounded-2xl border border-signal/40 bg-signal-soft p-5">
        <p className="mb-4 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-signal uppercase">
          <span className="size-1.5 rounded-full bg-signal" /> After · automated
        </p>
        <ol className="space-y-2.5">
          {after.map((s, i) => (
            <li key={s} className="grid grid-cols-[22px_1fr] gap-2 text-sm">
              <span className="font-mono text-[11px] text-signal">{i + 1}.</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
