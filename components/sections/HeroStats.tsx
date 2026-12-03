import { impactTotals } from "@/data/automation";
import { shippingWith } from "@/data/skills";
import { Counter } from "@/components/animations/Counter";
import { cn } from "@/lib/utils";

const brands = [
  "Von Diamonds",
  "Milo Jewels",
  "Spunge",
  "BHOR",
  "Magari",
  "Everest Facade",
  "Peru Tourism",
  "Suresh Surana & Associates",
  "Cincinnus",
  "Bombased",
  "Locobuzz",
  "Classic Digital",
];

/** Headline numbers, the stack I ship with, and the brands I've built for. */
export function HeroStats() {
  const stats = [
    { value: impactTotals.hoursPerMonth, suffix: " hrs", label: "saved every month by my automation", accent: true },
    { value: impactTotals.hoursPerYear, suffix: " hrs", label: "of team time handed back per year" },
    { value: 25, suffix: "", label: "client websites & stores shipped" },
    { value: impactTotals.fte, decimals: 2, suffix: " FTE", label: "capacity freed for the team" },
  ];

  return (
    <section aria-label="Highlights" className="relative border-b border-line bg-ink-0">
      <dl className="container-x grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            data-spotlight
            className={cn(
              "spotlight flex flex-col gap-2 py-7 md:py-9",
              i % 2 === 1 && "border-l border-line pl-5 md:pl-8",
              i === 2 && "md:border-l md:border-line md:pl-8",
              i > 1 && "border-t border-line md:border-t-0",
            )}
          >
            <dd className={cn("text-[clamp(2rem,4.2vw,3.5rem)] leading-none font-semibold tracking-[-0.05em]", s.accent ? "text-signal" : "text-fg")}>
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} duration={2.4} />
            </dd>
            <dt className="max-w-[15rem] text-xs leading-snug text-fg-muted md:text-[13px]">{s.label}</dt>
          </div>
        ))}
      </dl>

      {/* stack */}
      <div aria-label="Technologies I ship with" className="relative overflow-hidden border-t border-line py-4">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-0 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-0 to-transparent" />
        <ul className="marquee-track flex w-max items-center gap-3">
          {[...shippingWith, ...shippingWith].map((t, i) => (
            <li key={`${t}-${i}`} aria-hidden={i >= shippingWith.length} className="flex items-center gap-3 font-mono text-xs tracking-wide whitespace-nowrap text-fg-muted">
              <span className="rounded-full border border-line-strong px-3 py-1.5">{t}</span>
              <span className="size-1 rounded-full bg-signal/70" />
            </li>
          ))}
        </ul>
      </div>

      {/* brands */}
      <div className="relative overflow-hidden border-t border-line py-8 md:py-10">
        <p className="container-x eyebrow mb-5">Built for</p>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ink-0 to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ink-0 to-transparent" />
        <ul className="marquee-track marquee-reverse marquee-slow group flex w-max items-center gap-10 hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((b, i) => (
            <li
              key={`${b}-${i}`}
              aria-hidden={i >= brands.length}
              className="flex items-center gap-10 whitespace-nowrap"
            >
              <span className="serif-accent text-[clamp(2rem,4.5vw,3.75rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--signal-rgb)/0.55)] transition-colors duration-300 hover:text-signal">
                {b}
              </span>
              <span className="size-1.5 rotate-45 bg-signal/60" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
