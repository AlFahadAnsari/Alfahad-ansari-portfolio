import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/personal";
import { services } from "@/data/services";
import { getProject } from "@/data/projects";
import { Reveal } from "@/components/animations/Reveal";
import { SplitText } from "@/components/animations/SplitText";
import { accent } from "./SectionHeading";
import { WireCorners } from "@/components/ui/WireCorners";

const facts = [
  { k: "Based in", v: "Mumbai, India" },
  { k: "Currently", v: "AI Full Stack Developer, The Starter Labs" },
  { k: "Building since", v: "Jan 2024" },
  { k: "Focus", v: "Websites · E-commerce · Automation · AI" },
];

export function About() {
  return (
    <section id="about" className="relative pt-10 pb-12 md:pt-14 md:pb-16">
      <div className="container-x">
        <Reveal className="mb-8 flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.14em] text-signal">02</span>
          <span className="h-px w-10 bg-line-strong" />
          <span className="eyebrow">About Alfahad</span>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Story */}
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2rem,4.2vw,3.6rem)] leading-[1] font-medium tracking-[-0.045em]">
              <SplitText text={["I build products and the", accent("systems"), "that run them."]} stagger={0.04} />
            </h2>
            <div className="mt-8 space-y-5">
              {personal.intro.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className={i === 0 ? "text-xl leading-snug font-medium tracking-tight md:text-2xl" : "leading-relaxed text-fg-muted md:text-[17px]"}>
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Facts + positioning */}
          <Reveal delay={0.1} className="flex flex-col gap-4 lg:col-span-5">
            <figure data-spotlight className="spotlight group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-ink-1">
              <Image
                src={personal.photo.desk}
                alt="Alfahad Ansari coding at his desk"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[55%_40%] transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink-0/85 via-transparent to-transparent" />
              <WireCorners />
              <figcaption className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-fg-muted uppercase">
                <span>Alfahad · at the desk · Mumbai</span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> Open to work
                </span>
              </figcaption>
            </figure>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {facts.map((f) => (
                <div key={f.k} className="bg-ink-1 p-5">
                  <dt className="eyebrow">{f.k}</dt>
                  <dd className="mt-2 text-[15px] leading-snug">{f.v}</dd>
                </div>
              ))}
            </dl>
            <blockquote className="rounded-2xl border border-signal/30 bg-signal-soft p-6 text-[15px] leading-relaxed">
              <span aria-hidden className="mb-3 block font-serif text-4xl leading-none text-signal italic">“</span>
              {personal.positioning}
            </blockquote>
          </Reveal>
        </div>

        {/* What I can build */}
        <div className="mt-12 md:mt-14">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">What I can build</p>
              <h3 className="mt-3 text-[clamp(1.6rem,2.8vw,2.4rem)] leading-tight font-medium tracking-[-0.035em]">
                Any website, the systems behind it, and the business thinking around it.
              </h3>
            </div>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-[13px] transition-colors hover:border-signal hover:text-signal"
            >
              Have a project in mind? <ArrowUpRight className="size-3.5" />
            </Link>
          </Reveal>

          <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:snap-none sm:gap-px sm:overflow-hidden sm:rounded-3xl sm:border sm:border-line sm:bg-line sm:px-0 sm:pb-0 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const proof = s.examples.map(getProject).filter(Boolean);
              return (
                <li key={s.id} data-spotlight className="spotlight group flex w-[82vw] shrink-0 snap-center flex-col rounded-2xl border border-line bg-ink-1 p-6 transition-colors hover:bg-ink-2 sm:w-auto sm:rounded-none sm:border-0">
                  <Reveal delay={(i % 3) * 0.06} className="flex h-full flex-col">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] tracking-[0.14em] text-signal uppercase">{s.pillar}</span>
                      <span className="font-mono text-[10.5px] text-fg-dim">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h4 className="mt-5 text-xl leading-tight font-medium tracking-tight">{s.title}</h4>
                    <p className="mt-3 text-sm leading-relaxed text-fg-muted">{s.body}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {s.stack.map((t) => (
                        <li key={t} className="rounded-md border border-line bg-ink-0/60 px-2 py-0.5 font-mono text-[10px] text-fg-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {proof.length > 0 && (
                      <p className="mt-auto pt-6 text-xs leading-relaxed text-fg-dim">
                        <span className="text-fg-muted">Seen in </span>
                        {proof.map((p, k) => (
                          <span key={p!.slug}>
                            <Link href={`/projects/${p!.slug}`} className="underline decoration-line-strong underline-offset-4 transition-colors hover:text-signal hover:decoration-signal">
                              {p!.name}
                            </Link>
                            {k < proof.length - 1 ? ", " : ""}
                          </span>
                        ))}
                      </p>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
