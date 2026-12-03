import { cn } from "@/lib/utils";

/** Blueprint corner ticks for wireframe frames. Parent must be `relative`. */
export function WireCorners({ className }: { className?: string }) {
  const base = "pointer-events-none absolute size-3 border-signal/70";
  return (
    <span aria-hidden className={cn("contents", className)}>
      <span className={cn(base, "top-0 left-0 border-t border-l")} />
      <span className={cn(base, "top-0 right-0 border-t border-r")} />
      <span className={cn(base, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(base, "right-0 bottom-0 border-r border-b")} />
    </span>
  );
}
