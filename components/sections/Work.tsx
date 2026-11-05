import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, selectedWork, moreWorkSlugs } from "@/data/projects";
import { SelectedWork } from "@/components/projects/SelectedWork";
import { ProjectLibrary } from "@/components/projects/ProjectLibrary";
import { SectionHeading, accent } from "./SectionHeading";

export function Work() {
  const more = moreWorkSlugs.map((s) => projects.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section id="work" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Selected Work"
          title={["Systems that", accent("ship"), "and numbers that prove it."]}
          intro="Premium brands, custom ERPs, verification systems and government websites, each with its data flow, stack and the measurable result."
        />
        <SelectedWork items={selectedWork} />
      </div>

      <div id="library" className="container-x pt-14 md:pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">04 · More work</p>
            <h3 className="mt-3 text-[clamp(1.6rem,2.8vw,2.4rem)] leading-tight font-medium tracking-[-0.035em]">
              A few more from {projects.length} projects.
            </h3>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink-0 transition-colors hover:bg-signal"
          >
            View all {projects.length} projects
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <ProjectLibrary items={more} filters={false} />
      </div>
    </section>
  );
}
