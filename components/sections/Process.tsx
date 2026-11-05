"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { process } from "@/data/achievements";
import { SectionHeading, accent } from "./SectionHeading";
import { cn } from "@/lib/utils";

/** Interactive pipeline, auto-advances while visible, hover/focus to inspect a stage. */
export function Process() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || paused || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % process.length), 2600);
    return () => clearInterval(id);
  }, [inView, paused, reduce]);

  const step = process[active];

  return (
    <section id="process" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="08"
          label="Engineering Process"
          title={["How I", accent("build"), "products."]}
          intro="Seven stages, one loop. Automation isn't an afterthought. It's a stage of its own."
        />

        <div ref={ref} onPointerLeave={() => setPaused(false)}>
          {/* Pipeline rail */}
          <div className="relative">
            <div aria-hidden className="absolute top-[22px] right-0 left-0 hidden h-px bg-line-strong md:block" />
            <motion.div
              aria-hidden
              className="absolute top-[22px] left-0 hidden h-px bg-signal md:block"
              animate={{ width: `${(active / (process.length - 1)) * 100}%` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-7 md:gap-0">
              {process.map((p, i) => {
                const on = i === active;
                const passed = i <= active;
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onPointerEnter={() => {
                        setPaused(true);
                        setActive(i);
                      }}
                      onFocus={() => {
                        setPaused(true);
                        setActive(i);
                      }}
                      onClick={() => setActive(i)}
                      aria-pressed={on}
                      className="group flex w-full flex-col items-start gap-4 rounded-2xl border border-line p-4 text-left transition-colors md:items-center md:border-0 md:p-0 md:text-center"
                    >
                      <span
                        className={cn(
                          "relative grid size-11 place-items-center rounded-full border bg-ink-0 font-mono text-xs transition-all duration-500",
                          passed ? "border-signal text-signal" : "border-line-strong text-fg-dim",
                          on && "bg-signal text-signal-ink shadow-[0_0_0_8px_rgb(var(--signal-rgb)/0.12)]",
                        )}
                      >
                        {p.id}
                      </span>
                      <span className={cn("text-sm font-medium tracking-wide uppercase transition-colors md:text-[13px]", on ? "text-fg" : "text-fg-muted")}>
                        {p.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Stage detail */}
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-14 grid gap-8 rounded-3xl border border-line bg-ink-1 p-6 md:grid-cols-12 md:p-10"
            aria-live="polite"
          >
            <div className="md:col-span-7">
              <p className="font-mono text-xs text-signal">Stage {step.id}</p>
              <h3 className="display mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] uppercase">{step.title}</h3>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-fg-muted">{step.description}</p>
            </div>
            <div className="md:col-span-5 md:border-l md:border-line md:pl-10">
              <p className="eyebrow mb-4">Outputs</p>
              <ul className="space-y-3">
                {step.outputs.map((o) => (
                  <li key={o} className="flex items-center gap-3 border-b border-line pb-3 last:border-0">
                    <span className="size-1.5 rounded-full bg-signal" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
