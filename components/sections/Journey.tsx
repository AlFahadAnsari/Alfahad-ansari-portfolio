import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JourneyTimeline } from "@/components/journey/JourneyTimeline";
import { SectionHeading, accent } from "./SectionHeading";

export function Journey({ showLink = true }: { showLink?: boolean }) {
  return (
    <section id="journey" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Career Journey"
          title={["Every Line of Code", "Has a", accent("Story.")]}
          intro="From calculator apps in January 2024 to automation systems that free up two people's worth of time every month. These are the chapters so far."
        />
      </div>
      <JourneyTimeline />
      <div className="container-x">
        {showLink && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/journey"
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm transition-colors hover:border-fg"
            >
              Read the full journey
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
