"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { skills } from "@/data/skills";
import { SectionHeading, accent } from "./SectionHeading";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";
import { cn } from "@/lib/utils";

export function Skills() {
  const [active, setActive] = useState(skills[0].id);
  const group = skills.find((s) => s.id === active)!;

  return (
    <section id="skills" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="08"
          label="Technical Expertise"
          title={["The", accent("toolkit"), "behind the work."]}
          intro="No percentage bars. Just what I've shipped to production, and what I'm building with in projects and exploration."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Category list */}
          <ul role="tablist" aria-label="Skill categories" className="flex gap-2 overflow-x-auto no-scrollbar lg:col-span-4 lg:flex-col lg:gap-0 lg:border-t lg:border-line">
            {skills.map((s, i) => {
              const on = s.id === active;
              return (
                <li key={s.id} className="shrink-0 lg:border-b lg:border-line">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={`skills-${s.id}`}
                    onClick={() => setActive(s.id)}
                    onPointerEnter={() => setActive(s.id)}
                    className={cn(
                      "group flex w-full items-center gap-4 rounded-full border px-4 py-2 text-left transition-colors lg:rounded-none lg:border-0 lg:px-0 lg:py-5",
                      on ? "border-fg text-fg" : "border-line-strong text-fg-muted hover:text-fg",
                    )}
                  >
                    <span className={cn("hidden font-mono text-xs lg:inline", on ? "text-signal" : "text-fg-dim")}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm whitespace-nowrap lg:text-2xl lg:font-medium lg:tracking-tight">{s.label}</span>
                    <span className="ml-auto hidden font-mono text-xs text-fg-dim lg:inline">
                      {s.production.length + s.exploring.length}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Detail */}
          <div data-spotlight className="spotlight min-h-[360px] rounded-3xl border border-line bg-ink-1 p-6 md:p-10 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={group.id}
                id={`skills-${group.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="text-3xl font-medium tracking-tight">{group.label}</h3>
                  <p className="text-sm text-fg-dim">{group.description}</p>
                </div>

                <div className="mt-10">
                  <p className="mb-4 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-fg-muted uppercase">
                    <span className="size-1.5 rounded-full bg-signal" /> Shipped in production
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {group.production.map((s, i) => (
                      <motion.li
                        key={s}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.03 }}
                        className="rounded-full border border-signal/40 bg-signal-soft px-4 py-2 text-sm"
                      >
                        {s}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10">
                  <p className="mb-4 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-fg-muted uppercase">
                    <span className="size-1.5 rounded-full border border-fg-dim" /> Projects &amp; exploration
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {group.exploring.map((s, i) => (
                      <motion.li
                        key={s}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + i * 0.03 }}
                        className="rounded-full border border-dashed border-line-strong px-4 py-2 text-sm text-fg-muted"
                      >
                        {s}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
