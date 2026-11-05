import { ImpactDashboard } from "@/components/automation/ImpactDashboard";
import { AutomationExplorer } from "@/components/automation/AutomationExplorer";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading, accent } from "./SectionHeading";

export function Automation() {
  return (
    <section id="automation" className="relative overflow-hidden border-t border-line py-12 md:py-16">
      <div aria-hidden className="absolute top-0 left-1/2 -z-10 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-signal/[0.06] blur-[140px]" />
      <div className="container-x">
        <SectionHeading
          index="05"
          label="Automation & AI"
          title={["Engineering", accent("Beyond"), "Code."]}
          intro="Turning repetitive business operations into intelligent, automated systems, measured in hours handed back to the team, not lines of code."
        />

        <div id="impact" className="scroll-mt-24">
          <Reveal>
            <p className="eyebrow mb-6">Business impact</p>
          </Reveal>
          <ImpactDashboard />
        </div>

        <div className="mt-14 md:mt-16">
          <Reveal className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
            <h3 className="text-[clamp(1.8rem,3.6vw,3rem)] leading-[1] font-medium tracking-[-0.04em] md:col-span-7">
              Open any tool. Read it like an engineering report.
            </h3>
            <p className="text-fg-muted md:col-span-5">
              Problem, manual workflow, solution, architecture, technologies, workflow and measurable impact, for every
              automation, live or in development.
            </p>
          </Reveal>
          <AutomationExplorer />
        </div>
      </div>
    </section>
  );
}
