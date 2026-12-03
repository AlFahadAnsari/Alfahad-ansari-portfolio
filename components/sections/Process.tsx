"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Clock3 } from "lucide-react";
import { process } from "@/data/achievements";
import { WireCorners } from "@/components/ui/WireCorners";
import { DesignBlueprint } from "./DesignBlueprint";
import { SectionHeading, accent } from "./SectionHeading";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";
import { cn } from "@/lib/utils";

const SPAN = 14; // relative timeline units
const COLS = 14;
const pct = (v: number) => `${(v / SPAN) * 100}%`;
const markers = [
  { at: 0, label: "Kick-off" },
  { at: 4.7, label: "Staging link" },
  { at: 11.1, label: "Go-live" },
  { at: 12.6, label: "Every month after" },
];

/** "How a project runs": a wireframe Gantt chart of the seven phases. */
export function Process() {
  // open on Design so the wireframe → mockup figure is visible straight away
  const [active, setActive] = useState(() => Math.max(0, process.findIndex((p) => p.title === "Design")));
  const step = process[active];

  return (
    <section id="process" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="08"
          label="How a project runs"
          title={["Clear stages,", accent("weekly"), "visibility."]}
          intro="A staging link you can open early, a check-in every week and care that continues after launch. Here is the blueprint."
        />

        <div className="relative rounded-2xl border border-line bg-ink-1/60 p-4 md:p-6">
          <WireCorners />
          {/* note */}
          <div className="wire hatch mb-5 flex items-start gap-3 rounded-xl bg-ink-0/60 px-4 py-3 text-sm">
            <Clock3 className="mt-0.5 size-4 shrink-0 text-signal" />
            <p className="text-fg-muted">
              <span className="font-medium text-fg">No fixed template.</span> Your timeline is set once Discover and Plan are done, so
              every bar below is sized to your project.
            </p>
          </div>

          <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-fg-dim uppercase md:hidden">Swipe the chart →</p>
          <div className="no-scrollbar -mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
            <div className="relative min-w-[680px] md:min-w-[760px]">
              {/* header markers */}
              <div className="grid grid-cols-[112px_1fr] md:grid-cols-[210px_1fr] items-end border-b border-dashed border-signal/30 pb-2 font-mono text-[10px] tracking-[0.16em] text-fg-dim uppercase">
                <span>Phase</span>
                <div className="relative h-4">
                  {markers.map((m) => (
                    <span key={m.label} className="absolute -translate-x-1/2 whitespace-nowrap first:translate-x-0" style={{ left: pct(m.at) }}>
                      {m.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* rows */}
              <div className="relative">
                {/* blueprint grid + marker guides + scan line */}
                <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 left-[112px] md:left-[210px]">
                  <div className="blueprint absolute inset-0 opacity-70" />
                  {Array.from({ length: COLS - 1 }).map((_, i) => (
                    <span key={i} className="absolute inset-y-0 w-px bg-line" style={{ left: pct(i + 1) }} />
                  ))}
                  {markers.map((m) => (
                    <span key={m.label} className="absolute inset-y-0 w-px border-l border-dashed border-signal/30" style={{ left: pct(m.at) }} />
                  ))}
                  <span className="absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-signal to-transparent opacity-60 motion-safe:animate-[scan-x_9s_linear_infinite]" />
                </div>

                <ol>
                  {process.map((p, i) => {
                    const on = i === active;
                    const [s, e] = p.bar;
                    return (
                      <li key={p.id}>
                        <button
                          type="button"
                          onPointerEnter={() => setActive(i)}
                          onFocus={() => setActive(i)}
                          onClick={() => setActive(i)}
                          aria-pressed={on}
                          className={cn(
                            "group grid w-full grid-cols-[112px_1fr] md:grid-cols-[210px_1fr] items-center border-b border-line/70 py-3.5 text-left transition-colors",
                            on && "bg-signal/[0.04]",
                          )}
                        >
                          <span className="flex items-center gap-2 pr-2 md:gap-3 md:pr-3">
                            <span
                              className={cn(
                                "grid size-8 md:size-9 shrink-0 place-items-center rounded-lg font-mono text-xs transition-colors",
                                on ? "bg-signal text-signal-ink" : "wire text-signal",
                              )}
                            >
                              {p.id}
                            </span>
                            <span>
                              <span className={cn("block font-medium transition-colors", on ? "text-fg" : "text-fg-muted group-hover:text-fg")}>
                                {p.title}
                                {p.tag && <span className="hidden font-normal text-fg-dim md:inline"> ({p.tag})</span>}
                              </span>
                              {p.tag && <span className="block font-mono text-[10px] text-fg-dim md:hidden">({p.tag})</span>}
                              <span className="hidden font-mono text-[10px] tracking-[0.14em] text-fg-dim uppercase md:block">Step {p.id}</span>
                            </span>
                          </span>

                          <span className="relative block h-9">
                            <motion.span
                              className={cn(
                                "absolute top-1/2 h-6 -translate-y-1/2 rounded-md",
                                p.recurring ? "border border-signal/70 bg-ink-0" : "wire hatch",
                                on && !p.recurring && "border-solid border-signal bg-signal/15",
                              )}
                              style={{ left: pct(s), width: pct(e - s), transformOrigin: "left center" }}
                              initial={{ scaleX: 0, opacity: 0 }}
                              whileInView={{ scaleX: 1, opacity: 1 }}
                              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                              transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.1 + i * 0.12 }}
                            >
                              {p.recurring && (
                                <span className="absolute inset-0 flex items-center justify-around px-2">
                                  {Array.from({ length: 6 }).map((_, k) => (
                                    <span key={k} className="h-3 w-px bg-signal/70" />
                                  ))}
                                </span>
                              )}
                            </motion.span>
                            {/* milestone */}
                            <motion.span
                              className="absolute top-1/2 flex -translate-y-1/2 items-center gap-2"
                              style={{ left: `calc(${pct(p.milestone.at)} - 7px)` }}
                              initial={{ opacity: 0, scale: 0.4 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.6 + i * 0.12, type: "spring", stiffness: 300, damping: 18 }}
                            >
                              <span className={cn("size-3.5 rotate-45 border border-signal", on ? "bg-signal" : "bg-ink-0")} />
                              <span className={cn("rounded bg-ink-0/80 px-1 font-mono text-[10.5px] whitespace-nowrap", on ? "text-signal" : "text-fg-muted")}>
                                {p.milestone.label}
                              </span>
                            </motion.span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>

                {/* weekly check-ins */}
                <div className="grid grid-cols-[112px_1fr] md:grid-cols-[210px_1fr] items-center py-4">
                  <span className="flex items-center gap-3 pr-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-emerald-400/50 font-mono text-xs text-emerald-400">✓</span>
                    <span>
                      <span className="block font-medium">Weekly check-ins</span>
                      <span className="block font-mono text-[10px] tracking-[0.14em] text-emerald-400/80 uppercase">Progress every week</span>
                    </span>
                  </span>
                  <span className="relative block h-6">
                    <span aria-hidden className="absolute top-1/2 right-0 left-0 border-t border-dashed border-emerald-400/30" />
                    {Array.from({ length: COLS }).map((_, k) => (
                      <motion.span
                        key={k}
                        className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgb(52_211_153/0.6)]"
                        style={{ left: `calc(${pct(k + 0.5)})` }}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1 + k * 0.06 }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* phase detail */}
          <div className="mt-4 grid gap-4 border-t border-dashed border-signal/30 pt-5 md:grid-cols-12" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="grid gap-4 md:col-span-12 md:grid-cols-12"
              >
                <div className={step.title === "Design" ? "md:col-span-5" : "md:col-span-7"}>
                  <p className="font-mono text-[10.5px] tracking-[0.16em] text-signal uppercase">
                    Fig. {step.id} · {step.title}
                    {step.tag && ` (${step.tag})`}
                  </p>
                  <p className="mt-2 leading-relaxed text-fg-muted">{step.description}</p>
                  {step.title === "Design" && (
                    <>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {step.outputs.map((o) => (
                          <li key={o} className="wire rounded-md px-2.5 py-1 font-mono text-[11px] text-fg-muted">
                            {o}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
                {step.title === "Design" && (
                  <div className="md:col-span-7">
                    <DesignBlueprint />
                  </div>
                )}
                <ul className={cn("flex flex-wrap content-start gap-2 md:col-span-5 md:justify-end", step.title === "Design" && "hidden")}>
                  {step.outputs.map((o) => (
                    <li key={o} className="wire rounded-md px-2.5 py-1 font-mono text-[11px] text-fg-muted">
                      {o}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-4 text-right font-mono text-[10px] tracking-[0.16em] text-fg-dim uppercase">
            Scale: sized to your scope · hover a phase for details
          </p>
        </div>
      </div>
    </section>
  );
}
