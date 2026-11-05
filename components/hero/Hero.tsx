"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";
import { impactTotals } from "@/data/automation";
import { SplitText } from "@/components/animations/SplitText";
import { Magnetic } from "@/components/animations/Magnetic";
import { HeroSceneLoader } from "@/components/three/HeroSceneLoader";
import { useAnchorNav } from "@/components/navigation/useAnchorNav";
import { LocalTime } from "./LocalTime";
import { Counter } from "@/components/animations/Counter";
import { shippingWith } from "@/data/skills";
import { cn } from "@/lib/utils";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE_OUT_EXPO, delay },
});

export function Hero() {
  const onAnchor = useAnchorNav();

  return (
    <section id="top" aria-label="Introduction" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16">
      {/* Atmosphere */}
      <div aria-hidden className="grid-lines absolute inset-0 -z-20 opacity-60" />
      <div
        aria-hidden
        className="absolute top-[18%] right-[-10%] -z-10 size-[70vmin] rounded-full bg-signal/10 blur-[120px]"
      />
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: EASE_OUT_EXPO, delay: 0.2 }}
        className="absolute inset-y-0 right-[-28%] -z-10 w-[110%] opacity-70 sm:right-[-18%] lg:right-[-6%] lg:w-[68%] lg:opacity-100"
      >
        <HeroSceneLoader />
      </motion.div>

      {/* Meta strip */}
      <div className="container-x mt-8 flex items-center justify-between gap-6 font-mono text-[11px] tracking-[0.12em] text-fg-dim uppercase md:mt-10">
        <motion.p {...fade(0)} className="flex items-center gap-2.5 rounded-full border border-line-strong bg-ink-1/60 px-3 py-1.5 normal-case tracking-normal text-fg-muted backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
            <span className="relative size-2 rounded-full bg-emerald-400" />
          </span>
          {personal.availability}
        </motion.p>
        <motion.p {...fade(0.05)} className="hidden sm:block">
          Mumbai, IN · <LocalTime />
        </motion.p>
      </div>

      {/* Identity */}
      <div className="container-x flex flex-1 flex-col justify-center py-10 md:py-12">
        <motion.p {...fade(0.05)} className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.16em] text-fg-muted uppercase">
          <span className="inline-block size-1.5 rounded-full bg-signal" />
          {personal.title}
          <span className="text-fg-dim">/</span>
          {personal.subtitle}
        </motion.p>

        <h1 className="display text-[clamp(3.4rem,min(11vw,19vh),11rem)] uppercase">
          <SplitText text="Alfahad" immediate delay={0.05} stagger={0.06} className="block" />
          {" "}
          <SplitText text="Ansari" immediate delay={0.12} stagger={0.06} className="block pl-[0.06em] text-fg/90" />
        </h1>

        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-12 md:items-end">
          <h2 className="text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.03em] md:col-span-7">
            <SplitText
              immediate
              delay={0.3}
              stagger={0.035}
              text={[
                "Building Digital Products.",
                "Engineering",
                { text: "Intelligent", className: "serif-accent text-signal" },
                "Systems.",
              ]}
            />
          </h2>

          <div className="md:col-span-5 md:pl-6">
            <motion.p {...fade(0.45)} className="max-w-md text-base leading-relaxed text-fg-muted">
              {personal.heroSupport}
            </motion.p>
            <motion.div {...fade(0.55)} className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Link
                  href="/#work"
                  onClick={(e) => onAnchor(e, "/#work")}
                  className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink-0 transition-colors hover:bg-signal"
                >
                  Explore My Work
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>
              <Magnetic>
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-medium transition-colors hover:border-fg"
                >
                  Discover My Journey
                </Link>
              </Magnetic>
              <Link
                href="/#contact"
                onClick={(e) => onAnchor(e, "/#contact")}
                className="px-2 py-3 text-sm font-medium text-fg-muted underline decoration-line-strong underline-offset-[6px] transition-colors hover:text-fg hover:decoration-signal"
              >
                Let&apos;s Connect
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Headline numbers */}
      <motion.div {...fade(0.6)} className="border-t border-line bg-ink-0/60 backdrop-blur-sm">
        <dl className="container-x grid grid-cols-2 md:grid-cols-4">
          {[
            { value: impactTotals.hoursPerMonth, suffix: " hrs", label: "saved every month by my automation", accent: true },
            { value: impactTotals.hoursPerYear, suffix: " hrs", label: "of team time handed back per year" },
            { value: 25, suffix: "", label: "client websites & stores shipped" },
            { value: impactTotals.fte, decimals: 2, suffix: " FTE", label: "capacity freed for the team" },
          ].map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "flex flex-col gap-2 py-6 md:py-8",
                i % 2 === 1 && "border-l border-line pl-5 md:pl-8",
                i === 2 && "md:border-l md:border-line md:pl-8",
                i > 1 && "border-t border-line md:border-t-0",
              )}
            >
              <dd
                className={cn(
                  "text-[clamp(2rem,4.2vw,3.5rem)] leading-none font-semibold tracking-[-0.05em]",
                  s.accent ? "text-signal" : "text-fg",
                )}
              >
                <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} duration={2.4} viewMargin="0px 0px 0px 0px" />
              </dd>
              <dt className="max-w-[15rem] text-xs leading-snug text-fg-muted md:text-[13px]">{s.label}</dt>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* Stack marquee */}
      <div aria-label="Technologies I ship with" className="relative overflow-hidden border-t border-line py-4">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-0 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-0 to-transparent" />
        <ul className="marquee-track flex w-max items-center gap-3">
          {[...shippingWith, ...shippingWith].map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= shippingWith.length}
              className="flex items-center gap-3 font-mono text-xs tracking-wide whitespace-nowrap text-fg-muted"
            >
              <span className="rounded-full border border-line-strong px-3 py-1.5">{t}</span>
              <span className="size-1 rounded-full bg-signal/70" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
