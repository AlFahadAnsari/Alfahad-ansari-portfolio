"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading, accent } from "./SectionHeading";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";
import { cn } from "@/lib/utils";

/** What a client gets, in plain words. Every line is backed by numbers shown elsewhere on the site. */
const forClients = [
  { k: "One developer, idea to launch", v: "Design, build, testing, deployment and monthly care, without hand-offs between agencies." },
  { k: "26 client projects", v: "Websites, Shopify stores, ERPs and dashboards built or maintained for real brands." },
  { k: "322 hrs saved every month", v: "Automation I built that took repetitive work off a team's plate." },
  { k: "You always see progress", v: "A staging link you can open any time and a check-in every week." },
];

export function Experience({ journeyLink = true }: { journeyLink?: boolean }) {
  const [open, setOpen] = useState<string>(experience[0].id);
  const [tech, setTech] = useState<string>("");

  return (
    <section id="experience" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Experience"
          title={["2+ years building for", accent("real"), "businesses."]}
          intro="Agency experience means I'm used to deadlines, brand guidelines and working directly with business owners. Hiring? Open any role for the full technical detail."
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
                          <p className="max-w-2xl text-lg leading-relaxed">{role.plain}</p>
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
                          {/* technical detail for hiring teams, folded away for clients */}
                          <button
                            type="button"
                            onClick={() => setTech(tech === role.id ? "" : role.id)}
                            aria-expanded={tech === role.id}
                            aria-controls={`tech-${role.id}`}
                            className="mt-6 inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 font-mono text-[11px] tracking-[0.12em] text-fg-muted uppercase transition-colors hover:border-signal hover:text-signal"
                          >
                            Technical details
                            <ChevronDown className={cn("size-3.5 transition-transform duration-300", tech === role.id && "rotate-180")} />
                          </button>
                          <AnimatePresence initial={false}>
                            {tech === role.id && (
                              <motion.div
                                id={`tech-${role.id}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                                className="overflow-hidden"
                              >
                                <p className="mt-6 max-w-2xl leading-relaxed text-fg-muted">{role.summary}</p>
                                <ul className="mt-5 space-y-3.5">
                                  {role.points.map((pt) => (
                                    <li key={pt} className="grid grid-cols-[14px_1fr] gap-3 leading-relaxed text-fg-muted">
                                      <span className="mt-[0.7em] h-px w-full bg-signal" />
                                      {pt}
                                    </li>
                                  ))}
                                </ul>
                                <ul className="mt-6 flex flex-wrap gap-2">
                                  {role.stack.map((s) => (
                                    <li key={s} className="rounded-full bg-ink-2 px-3 py-1 font-mono text-[11px] text-fg-muted">
                                      {s}
                                    </li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>

          {/* What working with me looks like, in plain words */}
          <Reveal className="lg:col-span-4">
            <div data-spotlight className="spotlight rounded-2xl border border-line bg-ink-1 p-6 lg:sticky lg:top-24">
              <p className="eyebrow">Working with me</p>
              <ul className="mt-5 divide-y divide-line">
                {forClients.map((c) => (
                  <li key={c.k} className="py-4 first:pt-0">
                    <p className="font-medium text-fg">{c.k}</p>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">{c.v}</p>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contact"
                className="btn-shine mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink-0 transition-colors hover:bg-signal"
              >
                Start a project <ArrowUpRight className="size-4" />
              </Link>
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
