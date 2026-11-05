import Image from "next/image";
import { cn } from "@/lib/utils";

/** Minimal browser chrome around a real screenshot. */
export function BrowserFrame({
  src,
  alt,
  url,
  priority,
  className,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: {
  src: string;
  alt: string;
  url?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const host = url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : undefined;
  return (
    <figure className={cn("overflow-hidden rounded-xl border border-line-strong bg-ink-1 shadow-2xl shadow-black/50", className)}>
      <div className="flex h-9 items-center gap-3 border-b border-line px-3.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-ink-3" />
          <span className="size-2.5 rounded-full bg-ink-3" />
          <span className="size-2.5 rounded-full bg-ink-3" />
        </span>
        {host && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-ink-2 px-3 py-0.5 font-mono text-[10.5px] text-fg-dim">
            {host}
          </span>
        )}
      </div>
      <div className="relative aspect-[16/10] bg-ink-2">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />
      </div>
    </figure>
  );
}

/** Phone silhouette around a real mobile screenshot. */
export function PhoneFrame({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-line-strong bg-ink-1 p-1.5 shadow-2xl shadow-black/60",
        className,
      )}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.6rem] bg-ink-2">
        <Image src={src} alt={alt} fill sizes="260px" className="object-cover object-top" />
      </div>
    </figure>
  );
}

/** Shown when a project has no public screenshot, clearly not a fake one. */
export function NoPreview({ name, reason, className }: { name: string; reason: string; className?: string }) {
  return (
    <div
      className={cn(
        "relative grid aspect-[16/10] place-items-center overflow-hidden rounded-xl border border-dashed border-line-strong bg-ink-1",
        className,
      )}
    >
      <div aria-hidden className="grid-lines absolute inset-0 opacity-70" />
      <div className="relative text-center">
        <p className="display text-[clamp(3rem,8vw,6rem)] text-ink-3 uppercase">{name.slice(0, 2)}</p>
        <p className="mt-2 font-mono text-[11px] tracking-[0.12em] text-fg-dim uppercase">{reason}</p>
      </div>
    </div>
  );
}
