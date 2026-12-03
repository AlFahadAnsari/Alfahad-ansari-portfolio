"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type AnimationPlaybackControls } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Design phase figure: the same page as a wireframe and as the finished mockup.
 * A divider sweeps between them; pointer users can scrub it.
 */
export function DesignBlueprint() {
  const reduce = useReducedMotion();
  const x = useMotionValue(50);
  const wrap = useRef<HTMLDivElement>(null);
  const loop = useRef<AnimationPlaybackControls | null>(null);

  const play = () => {
    loop.current?.stop();
    loop.current = animate(x, [x.get(), 14, 86, 50], { duration: 7, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" });
  };

  useEffect(() => {
    if (reduce) return;
    play();
    return () => loop.current?.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- start once; play() only touches refs and the motion value
  }, [reduce]);

  const clip = useTransform(x, (v) => `inset(0 0 0 ${v}%)`);
  const left = useTransform(x, (v) => `${v}%`);

  return (
    <figure
      ref={wrap}
      className="relative aspect-[16/9] w-full touch-pan-y overflow-hidden rounded-xl border border-line bg-ink-0 select-none"
      onPointerMove={(e) => {
        if (reduce || e.pointerType === "touch") return;
        const r = wrap.current?.getBoundingClientRect();
        if (!r) return;
        loop.current?.stop();
        x.set(Math.min(96, Math.max(4, ((e.clientX - r.left) / r.width) * 100)));
      }}
      onPointerLeave={() => !reduce && play()}
      aria-label="The same page shown as a wireframe and as the finished mockup"
    >
      <Screen mode="wire" />
      <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
        <Screen mode="mock" />
      </motion.div>

      {/* divider */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-signal shadow-[0_0_14px_rgb(var(--signal-rgb)/0.8)]" style={{ left }}>
        <span className="absolute top-1/2 left-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-signal bg-ink-0 font-mono text-[10px] text-signal">
          ⟷
        </span>
      </motion.div>

      <span className="pointer-events-none absolute bottom-2.5 left-3 rounded bg-ink-0/80 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-fg-dim uppercase">
        Wireframe
      </span>
      <span className="pointer-events-none absolute right-3 bottom-2.5 rounded bg-ink-0/80 px-1.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-signal uppercase">
        Mockup
      </span>
    </figure>
  );
}

/** One page layout, drawn either as a lo-fi wireframe or as the finished UI. */
function Screen({ mode }: { mode: "wire" | "mock" }) {
  const wire = mode === "wire";
  const box = wire ? "border border-dashed border-signal/45" : "";
  const line = (w: string, tone = "") => <span className={cn("block h-1.5 rounded-full", w, wire ? "bg-fg-dim/35" : tone || "bg-fg-muted/60")} />;

  return (
    <div className={cn("absolute inset-0 flex flex-col gap-[4%] p-[4%]", wire ? "blueprint bg-ink-0" : "bg-[#14120f]")}>
      {/* nav */}
      <div className={cn("flex h-[9%] items-center justify-between rounded-md px-[3%]", box, !wire && "bg-ink-2")}>
        <span className={cn("size-3 rounded-full", wire ? "border border-dashed border-signal/60" : "bg-signal")} />
        <span className="flex w-[40%] justify-between">
          {line("w-[22%]")}
          {line("w-[22%]")}
          {line("w-[22%]")}
        </span>
        <span className={cn("h-[55%] w-[14%] rounded-full", wire ? "border border-dashed border-signal/60" : "bg-fg")} />
      </div>

      {/* hero */}
      <div className="flex h-[46%] gap-[4%]">
        <div className={cn("flex w-[52%] flex-col justify-center gap-[7%] rounded-md p-[4%]", box)}>
          <span className={cn("block h-[13%] w-[85%] rounded", wire ? "bg-fg-dim/40" : "bg-fg")} />
          <span className={cn("block h-[13%] w-[60%] rounded", wire ? "bg-fg-dim/40" : "bg-signal")} />
          {line("w-[75%]")}
          {line("w-[55%]")}
          <span className={cn("mt-[3%] h-[14%] w-[38%] rounded-full", wire ? "border border-dashed border-signal/60" : "bg-fg")} />
        </div>
        <div
          className={cn(
            "relative w-[44%] overflow-hidden rounded-md",
            wire ? box : "bg-[radial-gradient(circle_at_30%_25%,rgb(var(--signal-rgb)/0.75),rgb(var(--signal-rgb)/0.15)_55%,transparent_80%)] bg-ink-2",
          )}
        >
          {wire ? (
            <svg className="absolute inset-0 size-full text-signal/40" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
              <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
              <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
            </svg>
          ) : (
            <span className="absolute right-[10%] bottom-[12%] left-[10%] h-[22%] rounded-md bg-ink-0/70 backdrop-blur-sm" />
          )}
        </div>
      </div>

      {/* cards */}
      <div className="grid flex-1 grid-cols-3 gap-[3%]">
        {[0, 1, 2].map((i) => (
          <div key={i} className={cn("flex flex-col justify-end gap-[10%] rounded-md p-[6%]", box, !wire && "bg-ink-2")}>
            <span className={cn("block h-[38%] rounded", wire ? "border border-dashed border-signal/35" : i === 1 ? "bg-signal/70" : "bg-ink-3")} />
            {line("w-[80%]", "bg-fg/80")}
            {line("w-[50%]")}
          </div>
        ))}
      </div>
    </div>
  );
}
