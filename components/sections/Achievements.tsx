import { achievements } from "@/data/achievements";
import { experience } from "@/data/experience";
import { Counter } from "@/components/animations/Counter";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading, accent } from "./SectionHeading";

const marks = [
  "Joined The Starter Labs · Sep 2024",
  "Built the TSL Automation Centre",
  "4 automation tools live",
  "322 hrs saved every month",
  "22 brands tracked nightly",
  "26 client projects",
  "2.01 FTE capacity freed",
];

export function Achievements() {
  const months = experience[0].duration;
  return (
    <section id="achievements" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="11"
          label="Achievements & Milestones"
          title={["The", accent("numbers"), "so far."]}
          intro={`${months} at The Starter Labs, measured in what the work changed.`}
        />

        <dl className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal key={a.label} delay={(i % 3) * 0.08} className="border-r border-b border-line p-8 md:p-10">
              <dd className="text-[clamp(3rem,6vw,5rem)] leading-none font-semibold tracking-[-0.05em]">
                <Counter
                  value={a.value}
                  decimals={"decimals" in a ? a.decimals : 0}
                  prefix={"prefix" in a ? a.prefix : ""}
                  suffix={a.suffix}
                  className={i === 0 ? "text-signal" : undefined}
                />
              </dd>
              <dt className="mt-4 max-w-[16rem] text-sm leading-relaxed text-fg-muted">{a.label}</dt>
            </Reveal>
          ))}
        </dl>
      </div>

      {/* Milestone ticker */}
      <div aria-hidden className="mt-14 overflow-hidden border-y border-line py-6">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
          {[...marks, ...marks].map((m, i) => (
            <span key={i} className="flex items-center gap-12 text-2xl font-medium tracking-tight text-fg-dim md:text-3xl">
              {m}
              <span className="size-2 rounded-full bg-signal" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
