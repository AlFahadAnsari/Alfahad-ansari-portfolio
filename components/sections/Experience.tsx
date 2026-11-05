"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading, accent } from "./SectionHeading";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";
import { cn } from "@/lib/utils";

/**
 * Capability evolution, derived from each role's documented responsibilities.
 * Columns are chapters in chronological order: Ntech → Actify → TSL.
 */
const capabilities: { label: string; by: [boolean, boolean, boolean] }[] = [
  { label: "Frontend interfaces", by: [true, true, true] },
  { label: "Backend & REST APIs", by: [true, true, true] },
  { label: "Databases", by: [true, false, true] },
  { label: "State & product features", by: [false, true, true] },
  { label: "End-to-end delivery & deployment", by: [false, false, true] },
  { label: "Business automation", by: [false, false, true] },
  { label: "AI-powered workflows", by: [false, false, true] },
];

export function Experience({ journeyLink = true }: { journeyLink?: boolean }) {
  const [open, setOpen] = useState<string>(experience[0].id);
  const chronological = [...experience].reverse();

  return (
    <section id="experience" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Professional Experience"
          title={["Three roles.", accent("One"), "direction."]}
          intro="From interfaces, to products, to the systems around them. Each chapter widened what I own end to end."
        />

        <div className="grid gap-16 lg:grid-cols-12">
          {/* Roles */}
          <ol className="border-t border-line lg:col-span-8">
            {experience.map((role) => {
              const isOpen = open === role.id;
              return (
                <li key={role.id} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? "" : role.id)}
                    aria-expanded={isOpen}
                    aria-controls={`role-${role.id}`}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-5 py-8 text-left md:gap-8"
                  >
                    <span className="pt-2 font-mono text-xs text-fg-dim">{role.chapter}</span>
                    <span>
                      <span className="block text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-medium tracking-[-0.03em] transition-colors group-hover:text-signal">
                        {role.role}
                      </span>
                      <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-fg-muted">
                        <span className="text-fg">{role.company}</span>
                        <span>·</span>
                        <span>{role.type}</span>
                        <span>·</span>
                        <span className="tabular">
                          {role.start} to {role.end}
                        </span>
                        <span className="text-fg-dim">({role.duration})</span>
                      </span>
                    </span>
                    <span
                      className={cn(
                        "mt-2 grid size-9 place-items-center rounded-full border border-line-strong transition-all duration-500",
                        isOpen && "rotate-45 border-signal bg-signal text-signal-ink",
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`role-${role.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="pb-10 pl-10 md:pl-14">
                          <p className="max-w-2xl text-lg leading-relaxed">{role.summary}</p>
                          <p className="mt-2 text-sm text-fg-dim">{role.location}</p>
                          {role.metrics && (
                            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
                              {role.metrics.map((m) => (
                                <div key={m.label} className="bg-ink-1 p-4">
                                  <dd className="text-2xl font-semibold tracking-[-0.04em] text-signal md:text-3xl">{m.value}</dd>
                                  <dt className="mt-1.5 text-[11px] leading-snug text-fg-dim">{m.label}</dt>
                                </div>
                              ))}
                            </dl>
                          )}
                          <ul className="mt-8 space-y-3.5">
                            {role.points.map((pt) => (
                              <li key={pt} className="grid grid-cols-[14px_1fr] gap-3 leading-relaxed text-fg-muted">
                                <span className="mt-[0.7em] h-px w-full bg-signal" />
                                {pt}
                              </li>
                            ))}
                          </ul>
                          <ul className="mt-8 flex flex-wrap gap-2">
                            {role.stack.map((s) => (
                              <li key={s} className="rounded-full bg-ink-2 px-3 py-1 font-mono text-[11px] text-fg-muted">
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* Evolution matrix */}
          <Reveal className="lg:col-span-4">
            <div className="rounded-2xl border border-line bg-ink-1 p-6 lg:sticky lg:top-24">
              <p className="eyebrow">How the scope grew</p>
              <table className="mt-6 w-full text-sm">
                <caption className="sr-only">Capabilities owned in each role</caption>
                <thead>
                  <tr className="text-left">
                    <th scope="col" className="pb-4 font-normal text-fg-dim">
                      <span className="sr-only">Capability</span>
                    </th>
                    {chronological.map((r) => (
                      <th key={r.id} scope="col" className="w-14 pb-4 text-center font-mono text-[10px] font-normal tracking-wider text-fg-dim uppercase">
                        {r.company.split(" ")[0]}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {capabilities.map((c, ri) => (
                    <tr key={c.label} className="border-t border-line">
                      <th scope="row" className="py-3 pr-2 text-left font-normal text-fg-muted">
                        {c.label}
                      </th>
                      {c.by.map((on, ci) => (
                        <td key={ci} className="text-center">
                          <motion.span
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: ci * 0.25 + ri * 0.04, type: "spring", stiffness: 300, damping: 20 }}
                            className={cn(
                              "mx-auto block size-2.5 rounded-full",
                              on ? (ci === 2 ? "bg-signal" : "bg-fg") : "border border-line-strong",
                            )}
                            aria-label={on ? "Yes" : "No"}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-6 text-xs leading-relaxed text-fg-dim">
                Based on the documented responsibilities of each role.
              </p>
            </div>
          </Reveal>
        </div>
        {journeyLink && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/journey"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm transition-colors hover:border-signal hover:text-signal"
            >
              See the full journey, chapter by chapter
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
