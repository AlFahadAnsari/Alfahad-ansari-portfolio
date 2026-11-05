"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import type { Milestone } from "@/types";
import { milestones } from "@/data/achievements";
import { experience } from "@/data/experience";
import { getProject } from "@/data/projects";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";
import { BrandPlate } from "@/components/projects/BrandPlate";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const N = milestones.length;
const AUTOPLAY_MS = 6500;

/**
 * Compact chapter carousel: one viewport tall, no scroll hijacking.
 * Cards slide in from the right when the section appears; move between them
 * by swiping / trackpad, the arrows, the rail, or the ← → keys. Autoplays
 * while visible; only the pause button (or reduced motion) stops it.
 */
export function JourneyTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const inView = useInView(rootRef, { margin: "-25% 0px -25% 0px" });
  const reduce = useReducedMotion();
  const running = playing && inView && !reduce;

  const go = useCallback((i: number) => {
    const track = trackRef.current;
    const next = (i + N) % N;
    const card = track?.children[next] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2, behavior: "smooth" });
  }, []);

  // Which card is centred in the track → active chapter.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { root: track, threshold: 0.6 },
    );
    Array.from(track.children).forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [running, active, go]);

  // Entrance: chapters slide in from the right, one after another.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-chapter]", {
          x: 160,
          opacity: 0,
          rotateY: -12,
          duration: 1.1,
          stagger: 0.12,
          ease: "expo.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 75%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div
      ref={rootRef}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      {/* Rail */}
      <div className="container-x">
        <div className="relative rounded-2xl border border-line bg-ink-1/80 px-4 py-4 backdrop-blur md:px-6">
          <div className="relative">
            <div aria-hidden className="absolute top-[13px] right-[calc(100%/14)] left-[calc(100%/14)] hidden h-px bg-line-strong lg:block" />
            <motion.div
              aria-hidden
              className="absolute top-[13px] left-[calc(100%/14)] hidden h-px bg-gradient-to-r from-signal/30 via-signal to-signal lg:block"
              animate={{ width: `calc((100% - 100% / 7) * ${active / (N - 1)})` }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
            <ol aria-label="Career chapters" className="no-scrollbar relative flex gap-1 overflow-x-auto lg:grid lg:grid-cols-7">
              {milestones.map((m, i) => {
                const on = i === active;
                const passed = i <= active;
                return (
                  <li key={m.title} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={on ? "step" : undefined}
                      className="group flex w-28 flex-col items-center gap-2 rounded-xl px-1 py-0.5 text-center lg:w-full"
                    >
                      <span
                        className={cn(
                          "relative grid size-[22px] place-items-center rounded-full border bg-ink-1 transition-all duration-500",
                          passed ? "border-signal" : "border-line-strong group-hover:border-fg-dim",
                          on && "scale-110 shadow-[0_0_0_6px_rgb(var(--signal-rgb)/0.15),0_0_24px_rgb(var(--signal-rgb)/0.5)]",
                        )}
                      >
                        <span className={cn("size-2 rounded-full transition-colors", on ? "bg-signal" : passed ? "bg-signal/60" : "bg-fg-dim")} />
                      </span>
                      <span className={cn("font-mono text-[10px] tracking-[0.1em] uppercase transition-colors", on ? "text-signal" : "text-fg-dim")}>{m.year}</span>
                      <span className={cn("text-[12.5px] leading-tight transition-colors", on ? "text-fg" : "text-fg-muted group-hover:text-fg")}>{m.short}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Career chapters, use left and right arrow keys"
        className="no-scrollbar mt-5 flex items-start snap-x snap-mandatory gap-4 lg:items-stretch overflow-x-auto scroll-smooth px-[max(1.25rem,calc((100vw-min(86vw,1320px))/2))] pb-2 outline-none [perspective:1600px] md:gap-6"
      >
        {milestones.map((m, i) => (
          <article
            key={m.title}
            data-chapter
            data-index={i}
            id={`chapter-${i}`}
            className="w-[88vw] shrink-0 snap-center md:w-[min(86vw,1320px)] lg:h-[560px]"
          >
            <ChapterCard m={m} index={i} active={i === active} />
          </article>
        ))}
      </div>

      {/* Controls */}
      <div className="container-x mt-5 flex items-center gap-3">
        <button type="button" onClick={() => go(active - 1)} aria-label="Previous chapter" className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-signal hover:text-signal">
          <ArrowLeft className="size-4" />
        </button>
        <button type="button" onClick={() => go(active + 1)} aria-label="Next chapter" className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-signal hover:text-signal">
          <ArrowRight className="size-4" />
        </button>
        {!reduce && (
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pause autoplay" : "Play autoplay"}
            className="grid size-10 place-items-center rounded-full text-fg-muted transition-colors hover:text-fg"
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </button>
        )}
        <div className="ml-1 h-0.5 flex-1 overflow-hidden rounded-full bg-ink-3">
          {running && (
            <motion.div
              key={active}
              className="h-full bg-signal"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
            />
          )}
        </div>
        <span className="font-mono text-xs text-fg-dim tabular">
          {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

function ChapterCard({ m, index, active }: { m: Milestone; index: number; active: boolean }) {
  const linked = (m.projects ?? []).map(getProject).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const role = m.role ? experience.find((e) => e.id === m.role) : undefined;

  return (
    <div
      data-card
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-3xl border bg-ink-1 transition-[border-color,box-shadow,opacity,transform] duration-700",
        active ? "border-signal/40 shadow-[0_40px_120px_-40px_rgb(var(--signal-rgb)/0.35)]" : "scale-[0.97] border-line opacity-45",
      )}
    >
      {/* Ambient glow + giant outlined year */}
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-[28rem] rounded-full bg-signal/10 blur-[110px]" />
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 -bottom-8 font-semibold tracking-[-0.06em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.07)] text-[clamp(7rem,18vw,17rem)] leading-none"
      >
        {m.year.match(/\d{4}/)?.[0]}
      </span>

      <div className="relative grid flex-1 content-start gap-8 p-6 md:p-9 lg:content-center lg:grid-cols-12 lg:items-center lg:gap-14 lg:p-14">
        {/* Story */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border border-signal/50 font-mono text-xs text-signal">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] text-fg-dim uppercase">
              Chapter {String(index + 1).padStart(2, "0")} of {String(N).padStart(2, "0")} · <span className="text-signal">{m.year}</span>
            </span>
          </div>
          <h3 className="mt-6 text-[clamp(1.8rem,3.4vw,3.3rem)] leading-[1] font-semibold tracking-[-0.045em]">{m.title}</h3>
          <p className="mt-5 max-w-xl leading-relaxed text-fg-muted md:text-lg">{m.detail}</p>
          {m.tags && (
            <ul className="mt-7 flex max-w-xl flex-wrap gap-1.5">
              {m.tags.map((t) => (
                <li key={t} className="rounded-full border border-line-strong bg-ink-0/50 px-2.5 py-1 font-mono text-[10.5px] text-fg-muted">
                  {t}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Evidence */}
        <div className="lg:col-span-6">
          {linked.length > 0 ? (
            <>
              <p className="eyebrow mb-3">Built in this chapter · {linked.length}</p>
              <ul className={cn("grid grid-cols-2 gap-3", linked.length > 4 && "xl:grid-cols-3")}>
                {linked.slice(0, 6).map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/projects/${p.slug}`}
                      data-cursor="Open"
                      className="group block overflow-hidden rounded-xl border border-line bg-ink-2/70 transition-colors hover:border-signal/50"
                    >
                      <span className="relative block aspect-[16/9] overflow-hidden bg-ink-3">
                        {p.images?.desktop ? (
                          <Image
                            src={p.images.desktop}
                            alt=""
                            fill
                            sizes="(min-width: 1280px) 260px, 220px"
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : p.system ? (
                          <span className="flex h-full flex-col items-center justify-center gap-1 px-2">
                            <span className="truncate font-mono text-[9px] text-fg-dim">{p.system.inputs.slice(0, 2).join(" + ")}</span>
                            <span className="rounded-md border border-signal/60 px-2 py-0.5 text-[10px] text-fg shadow-[0_0_18px_-4px_rgb(var(--signal-rgb)/0.6)]">
                              {p.system.core}
                            </span>
                            <span className="truncate font-mono text-[9px] text-fg-dim">{p.system.outputs.slice(0, 2).join(" + ")}</span>
                          </span>
                        ) : (
                          <BrandPlate project={p} size="sm" />
                        )}
                      </span>
                      <span className="flex items-center justify-between gap-2 px-3 py-2">
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] transition-colors group-hover:text-signal">{p.name}</span>
                          <span className="block truncate text-[10.5px] text-fg-dim">{p.kind ?? p.tagline}</span>
                        </span>
                        <ArrowUpRight className="size-3.5 shrink-0 text-fg-dim transition-colors group-hover:text-signal" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : role ? (
            <div className="rounded-2xl border border-line bg-ink-2/60 p-6 lg:p-7">
              <p className="eyebrow">Role</p>
              <p className="mt-3 text-2xl font-medium tracking-tight">{role.role}</p>
              <p className="mt-1 text-sm text-fg-muted">
                {role.company} · {role.type} · {role.start} to {role.end} ({role.duration})
              </p>
              <ul className="mt-5 space-y-2.5">
                {role.points.slice(0, 3).map((pt) => (
                  <li key={pt} className="grid grid-cols-[12px_1fr] gap-2.5 text-sm leading-relaxed text-fg-muted">
                    <span className="mt-[0.65em] h-px bg-signal" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ) : m.repos ? (
            <div className="rounded-2xl border border-line bg-ink-2/60 p-6 lg:p-7">
              <p className="eyebrow">First repositories on GitHub</p>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {m.repos.map((r) => (
                  <li key={r}>
                    <a
                      href={`${personal.github}/${r}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-lg border border-line bg-ink-1 px-3 py-2.5 font-mono text-[12px] text-fg-muted transition-colors hover:border-signal/50 hover:text-fg"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-signal/70" />
                      <span className="truncate">{r}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <a href={personal.github} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs text-fg-dim hover:text-signal">
                46 public repositories on GitHub <ArrowUpRight className="size-3" />
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
