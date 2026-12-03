"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { WireCorners } from "@/components/ui/WireCorners";
import { personal } from "@/data/personal";
import { Magnetic } from "@/components/animations/Magnetic";
import { useAnchorNav } from "@/components/navigation/useAnchorNav";
import { useLenis } from "@/components/layout/SmoothScroll";
import { SLIDES, PHASES } from "./screenPainter";
import { useKeyClick } from "./useKeyClick";
import type { IntroSettings } from "./RobotScene";
import { cn } from "@/lib/utils";

const RobotScene = dynamic(() => import("./RobotScene"), { ssr: false, loading: () => null });

/**
 * Cinematic intro: Alfahad (a background-removed photo cutout) codes at a curved monitor in a 3D studio. Scrolling dives
 * the camera into the screen (code → "I build …" slides → hero), then the page
 * continues. Sticky, not scroll-jacked; reduced motion gets a single still.
 */
export function IntroHero() {
  const section = useRef<HTMLElement>(null);
  const fpsRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const onAnchor = useAnchorNav();
  const lenis = useLenis();
  const { ensure, click } = useKeyClick();

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const still = useMotionValue(0.9);
  const progress = reduce ? still : scrollYProgress;

  const [sound, setSound] = useState(false);
  const [ambient, setAmbient] = useState(true);
  const [glow, setGlow] = useState(true);
  const settings = useRef<IntroSettings>({ ambient: true, glow: true, sound: false });
  useEffect(() => {
    settings.current = { ambient, glow, sound, onType: click };
  }, [ambient, glow, sound, click]);

  const [slide, setSlide] = useState(-1);
  useMotionValueEvent(progress, "change", (p) => {
    const span = (PHASES.slidesEnd - PHASES.editorEnd) / SLIDES.length;
    const idx = p < PHASES.editorEnd ? -1 : p >= PHASES.slidesEnd ? SLIDES.length : Math.floor((p - PHASES.editorEnd) / span);
    setSlide((cur) => (cur === idx ? cur : idx));
  });

  const introOpacity = useTransform(progress, [0, 0.12, 0.2], [1, 1, 0]);
  const introY = useTransform(progress, [0, 0.2], [0, -40]);
  const hintOpacity = useTransform(progress, [0, 0.05], [1, 0]);
  const hudOpacity = useTransform(progress, [0.16, 0.24, 0.76, 0.84], [0, 1, 1, 0]);
  const finalOpacity = useTransform(progress, [0.8, 0.9], [0, 1]);
  const finalY = useTransform(progress, [0.8, 0.92], [40, 0]);
  const barScale = useTransform(progress, [0, 1], [0, 1]);
  const portraitScale = useTransform(progress, [0.8, 1], [0.92, 1]);
  const [finalLive, setFinalLive] = useState(!!reduce);
  useMotionValueEvent(finalOpacity, "change", (o) => setFinalLive(o > 0.5));

  const skip = () => {
    const el = section.current;
    if (!el) return;
    const y = el.offsetTop + el.offsetHeight - window.innerHeight + 2;
    if (lenis) lenis.scrollTo(y, { duration: 1.6 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="top" ref={section} aria-label="Introduction" className="relative" style={{ height: reduce ? "100svh" : "340svh" }}>
      <div className="sticky top-0 h-svh overflow-hidden bg-ink-0">
        <RobotScene progress={progress} settings={settings} fpsRef={fpsRef} />

        {/* legibility vignettes */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-0/90 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink-0/95 via-ink-0/40 to-transparent" />

        {/* opening line */}
        <motion.div style={{ opacity: introOpacity, y: introY }} className="pointer-events-none absolute inset-x-0 bottom-[18%] md:bottom-[16%]">
          <div className="container-x">
            <div className="flex items-center gap-3">
              <span className="relative size-14 shrink-0 md:size-16">
                <Image src={personal.photo.avatar} alt="Alfahad Ansari" fill priority sizes="64px" className="rounded-full border-2 border-signal/70 object-cover shadow-[0_0_30px_-4px_rgb(var(--signal-rgb)/0.6)]" />
                <span className="absolute right-0.5 bottom-0.5 size-3.5 rounded-full border-2 border-ink-0 bg-emerald-400" />
              </span>
            <p className="flex w-fit items-center gap-2.5 rounded-full border border-line-strong bg-ink-0/60 px-3 py-1.5 text-xs text-fg-muted backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              {personal.availability}
            </p>
            </div>
            <p className="mt-5 max-w-[14ch] text-[clamp(2.4rem,5vw,4.75rem)] leading-[0.95] font-semibold tracking-[-0.05em]">
              Hi, I&apos;m Alfahad.
              <br />
              <span className="serif-accent font-normal text-signal">I build what runs</span>{" "}
              <span className="text-fg/80">the business.</span>
            </p>
          </div>
        </motion.div>

        {/* chapter HUD synced to the monitor */}
        <motion.ol
          style={{ opacity: hudOpacity }}
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-5 hidden -translate-y-1/2 space-y-3 rounded-xl border border-line bg-ink-0/75 px-4 py-3.5 backdrop-blur-md md:right-8 md:block"
        >
          {SLIDES.map((s, i) => (
            <li key={s.word} className="flex items-center justify-end gap-3">
              <span className={cn("font-mono text-[11px] tracking-[0.14em] uppercase transition-colors duration-500", slide === i ? "text-signal" : "text-fg-dim")}>
                {s.word.replace(".", "")}
              </span>
              <span className={cn("h-px transition-all duration-500", slide === i ? "w-10 bg-signal" : "w-4 bg-line-strong")} />
              <span className={cn("font-mono text-[10px]", slide === i ? "text-fg" : "text-fg-dim")}>0{i + 1}</span>
            </li>
          ))}
        </motion.ol>

        {/* final hero, on the screen */}
        <motion.div
          style={{ opacity: finalOpacity, y: finalY }}
          className={cn("absolute inset-0 flex items-center", finalLive ? "pointer-events-auto" : "pointer-events-none")}
        >
          <div className="container-x grid items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="text-center md:col-span-7 md:text-left">
              <p className="mx-auto w-fit font-mono text-[11px] tracking-[0.18em] text-signal uppercase md:mx-0">
                {personal.title} · {personal.subtitle}
              </p>
              <h1 className="display mt-5 text-[clamp(3rem,8.5vw,8.5rem)] uppercase">
                Alfahad
                <br />
                Ansari
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-[clamp(1.15rem,2vw,1.75rem)] leading-tight font-medium tracking-[-0.02em] md:mx-0">
                Building digital products. Engineering <span className="serif-accent text-signal">intelligent</span> systems.
              </p>
              <p className="mx-auto mt-4 max-w-xl text-fg-muted md:mx-0">{personal.heroSupport}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <Magnetic>
                  <Link
                    href="/#work"
                    onClick={(e) => onAnchor(e, "/#work")}
                    tabIndex={finalLive ? 0 : -1}
                    className="btn-shine group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-ink-0 transition-colors hover:bg-signal"
                  >
                    Explore My Work <ArrowUpRight className="size-4" />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link
                    href="/#contact"
                    onClick={(e) => onAnchor(e, "/#contact")}
                    tabIndex={finalLive ? 0 : -1}
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink-0/40 px-6 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:border-fg"
                  >
                    Hire me or start a project
                  </Link>
                </Magnetic>
              </div>
              {/* mobile: direct contact under the buttons */}
              <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-xs text-fg-muted md:hidden">
                <a href={`tel:+${personal.phoneIntl}`} tabIndex={finalLive ? 0 : -1} className="inline-flex items-center gap-1.5 hover:text-signal">
                  <Phone className="size-3.5 text-signal" /> {personal.phone}
                </a>
                <a href={`mailto:${personal.email}`} tabIndex={finalLive ? 0 : -1} className="inline-flex items-center gap-1.5 hover:text-signal">
                  <Mail className="size-3.5 text-signal" /> {personal.email}
                </a>
              </div>
            </div>

            {/* direct contact card */}
            <motion.div style={{ scale: portraitScale }} className="relative mx-auto hidden w-full max-w-[420px] md:col-span-5 md:block">
              <div className="relative rounded-3xl border border-signal/40 bg-ink-0/75 p-7 shadow-[0_40px_120px_-30px_rgb(var(--signal-rgb)/0.45)] backdrop-blur-md">
                <WireCorners />
                <p className="flex items-center gap-2.5 text-sm text-fg-muted">
                  <span className="relative flex size-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
                    <span className="relative size-2 rounded-full bg-emerald-400" />
                  </span>
                  {personal.availability}
                </p>
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {[
                    { Icon: Phone, k: "Call / WhatsApp", v: personal.phone, href: `tel:+${personal.phoneIntl}` },
                    { Icon: Mail, k: "Email", v: personal.email, href: `mailto:${personal.email}` },
                    { Icon: MapPin, k: "Based in", v: "Mumbai, India · remote worldwide", href: "" },
                  ].map(({ Icon, k, v, href }) => {
                    const body = (
                      <>
                        <span className="grid size-9 shrink-0 place-items-center rounded-full border border-signal/40 text-signal">
                          <Icon className="size-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] tracking-[0.16em] text-fg-dim uppercase">{k}</span>
                          <span className="block truncate text-[15px]">{v}</span>
                        </span>
                      </>
                    );
                    return (
                      <li key={k}>
                        {href ? (
                          <a href={href} tabIndex={finalLive ? 0 : -1} className="flex items-center gap-3.5 py-3.5 transition-colors hover:text-signal">
                            {body}
                          </a>
                        ) : (
                          <span className="flex items-center gap-3.5 py-3.5">{body}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* bottom bar: settings · hint · skip */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="container-x flex items-end justify-between gap-4 pb-5 md:pb-7">
            <fieldset className="space-y-1.5">
              <legend className="sr-only">Intro settings</legend>
              <Toggle
                label="Sound effect"
                on={sound}
                onChange={(v) => {
                  if (v) ensure();
                  setSound(v);
                }}
              />
              <Toggle label="Ambient motion" on={ambient} onChange={setAmbient} />
              <Toggle label="Screen glow" on={glow} onChange={setGlow} />
            </fieldset>

            <motion.button
              type="button"
              onClick={skip}
              style={{ opacity: hintOpacity }}
              className="absolute left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-fg-muted uppercase sm:flex"
            >
              <span className="relative h-9 w-5 rounded-full border border-line-strong">
                <motion.span
                  className="absolute top-1.5 left-1/2 h-2 w-0.5 -translate-x-1/2 rounded-full bg-signal"
                  animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
              </span>
              Scroll to say hello
            </motion.button>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1.5 rounded-md border border-line px-2 py-1 font-mono text-[10px] text-fg-dim sm:inline-flex">
                FPS <span ref={fpsRef} className="tabular text-signal">60</span>
              </span>
              {!reduce && (
                <button
                  type="button"
                  onClick={skip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-ink-0/50 px-3.5 py-2 font-mono text-[10.5px] tracking-[0.14em] text-fg-muted uppercase backdrop-blur transition-colors hover:border-signal hover:text-signal"
                >
                  Skip intro <ArrowDown className="size-3" />
                </button>
              )}
            </div>
          </div>
          <motion.div aria-hidden style={{ scaleX: barScale }} className="h-0.5 origin-left bg-gradient-to-r from-signal/30 via-signal to-signal" />
        </div>
      </div>
    </section>
  );
}

function Toggle({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="group flex cursor-pointer items-center gap-2.5 font-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase select-none">
      <input type="checkbox" className="peer sr-only" checked={on} onChange={(e) => onChange(e.target.checked)} />
      <span
        aria-hidden
        className={cn(
          "grid size-3.5 place-items-center rounded-[3px] border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-signal",
          on ? "border-signal bg-signal" : "border-line-strong group-hover:border-fg-dim",
        )}
      >
        {on && <span className="size-1.5 rounded-[1px] bg-signal-ink" />}
      </span>
      <span className={cn("transition-colors", on && "text-fg")}>{label}</span>
    </label>
  );
}
