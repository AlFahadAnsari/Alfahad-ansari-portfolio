import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Automation, Project } from "@/types";
import { groupLabels } from "@/data/projects";
import { BrowserFrame, PhoneFrame } from "@/components/projects/Frames";
import { BrandPlate } from "@/components/projects/BrandPlate";
import { ScopeTags, StatusDot } from "@/components/projects/ProjectMeta";
import { Reveal } from "@/components/animations/Reveal";
import { SplitText } from "@/components/animations/SplitText";
import { GithubIcon } from "@/components/ui/brand-icons";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { BeforeAfter } from "./BeforeAfter";
import { ImpactStrip } from "./ImpactStrip";
import { WorkflowSteps } from "./WorkflowSteps";
import { SystemMap } from "./SystemMap";

const CONTRIBUTION: Record<Project["scope"][number], string> = {
  Development: "Developed the website and took it to production.",
  Maintenance: "Ongoing maintenance: fixes, updates and improvements after launch.",
  Revamp: "Rebuilt and modernised the existing website.",
  Automation: "Designed and built the automation end-to-end: data sources, processing, output and deployment.",
  Product: "Designed and built the product: frontend, backend, data model and deployment.",
};


interface Section {
  id: string;
  title: string;
  node: React.ReactNode;
}

export function ProjectCaseStudy({
  project: p,
  automation: a,
  prev,
  next,
}: {
  project: Project;
  automation?: Automation;
  prev?: Project;
  next?: Project;
}) {
  const cs = p.caseStudy ?? {};
  const link = p.url ?? p.previewUrl;

  const stackGroups = [
    { label: "Frontend", items: cs.frontend },
    { label: "Backend", items: cs.backend },
    { label: "Database", items: cs.database },
    { label: "Integrations", items: cs.integrations },
  ].filter((g) => g.items?.length);
  const flatStack = [...new Set([...(p.stack ?? []), ...(a?.stack ?? []), ...(p.stack ? [] : (p.platform ?? []))])];

  const sections: Section[] = [
    {
      id: "overview",
      title: "Overview",
      node: <p className="text-xl leading-relaxed md:text-2xl">{p.summary}</p>,
    },
  ];

  if (p.metrics?.length && !a) {
    sections.push({
      id: "numbers",
      title: "By the numbers",
      node: (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {p.metrics.map((m) => (
            <div key={m.label} className="bg-ink-1 p-5">
              <dd className="text-3xl font-semibold tracking-[-0.04em] text-signal">{m.value}</dd>
              <dt className="mt-2 text-xs text-fg-dim">{m.label}</dt>
            </div>
          ))}
        </dl>
      ),
    });
  }
  if (p.highlights?.length) sections.push({ id: "highlights", title: "Highlights", node: <BulletList items={p.highlights} accent /> });
  if (p.system && !a) sections.push({ id: "system", title: "System map", node: <SystemMap map={p.system} /> });

  const problem = a?.problem ?? cs.problem;
  if (problem) sections.push({ id: "problem", title: "Problem", node: <p className="text-lg leading-relaxed text-fg-muted">{problem}</p> });
  if (cs.objective) sections.push({ id: "objective", title: "Objective", node: <p className="text-lg leading-relaxed text-fg-muted">{cs.objective}</p> });

  sections.push({
    id: "contribution",
    title: "My contribution",
    node: (
      <ul className="space-y-3">
        {(cs.contribution ?? p.scope.map((s) => CONTRIBUTION[s])).map((c) => (
          <li key={c} className="grid grid-cols-[14px_1fr] gap-3 text-lg leading-relaxed text-fg-muted">
            <span className="mt-[0.75em] h-px bg-signal" />
            {c}
          </li>
        ))}
      </ul>
    ),
  });

  const before = a?.before ?? cs.before;
  const after = a?.after ?? cs.after;
  if (before && after) sections.push({ id: "workflow-change", title: "Previous vs automated workflow", node: <BeforeAfter before={before} after={after} /> });

  const solution = a?.solution ?? cs.solution;
  if (solution) sections.push({ id: "solution", title: "Engineering solution", node: <p className="text-lg leading-relaxed">{solution}</p> });

  const architecture = a?.architecture ?? cs.architecture;
  if (architecture)
    sections.push({
      id: "architecture",
      title: "Technical architecture",
      node: (
        <div className="space-y-4">
          {p.system && a && <SystemMap map={p.system} />}
          <ArchitectureDiagram columns={architecture} />
        </div>
      ),
    });

  if (stackGroups.length || flatStack.length) {
    sections.push({
      id: "stack",
      title: "Technical stack",
      node: stackGroups.length ? (
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {stackGroups.map((g) => (
            <div key={g.label} className="bg-ink-1 p-5">
              <dt className="eyebrow mb-3">{g.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {g.items!.map((s) => (
                  <span key={s} className="rounded-full bg-ink-2 px-3 py-1 text-sm">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {flatStack.map((s) => (
            <li key={s} className="rounded-full border border-line-strong bg-ink-2 px-4 py-2 text-sm">
              {s}
            </li>
          ))}
        </ul>
      ),
    });
  }

  if (cs.features?.length) {
    sections.push({
      id: "features",
      title: "Key features",
      node: (
        <ul className="grid gap-3 sm:grid-cols-2">
          {cs.features.map((f, i) => (
            <li key={f} className="rounded-2xl border border-line bg-ink-1 p-5">
              <span className="font-mono text-[11px] text-signal">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 leading-relaxed">{f}</p>
            </li>
          ))}
        </ul>
      ),
    });
  }

  if (a?.workflow) sections.push({ id: "workflow", title: "Automation workflow", node: <WorkflowSteps steps={a.workflow} /> });
  if (cs.challenges?.length) sections.push({ id: "challenges", title: "Technical challenges", node: <BulletList items={cs.challenges} /> });
  if (cs.decisions?.length) sections.push({ id: "decisions", title: "Engineering decisions", node: <BulletList items={cs.decisions} /> });

  if (a) {
    sections.push({
      id: "impact",
      title: a.status === "live" ? "Measurable impact" : "Projected impact",
      node: (
        <div className="space-y-4">
          <ImpactStrip automation={a} />
          {a.notes?.map((n) => (
            <p key={n} className="text-sm text-fg-dim">
              {n}
            </p>
          ))}
        </div>
      ),
    });
  } else if (cs.results?.length) {
    sections.push({ id: "results", title: "Results", node: <BulletList items={cs.results} accent /> });
  }

  return (
    <article className="pt-28 md:pt-36">
      {/* Header */}
      <header className="container-x">
        <Reveal className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" /> All projects
          </Link>
          <span className="eyebrow">
            {groupLabels[p.group]}
            {p.kind && <span className="text-signal"> · {p.kind}</span>}
          </span>
        </Reveal>

        <h1 className="display mt-12 text-[clamp(3rem,10vw,9.5rem)]">
          <SplitText text={p.name} immediate stagger={0.06} />
        </h1>
        <Reveal delay={0.25}>
          <p className="mt-6 max-w-3xl text-[clamp(1.25rem,2.4vw,1.9rem)] leading-snug text-fg-muted">{p.tagline}</p>
        </Reveal>

        <Reveal delay={0.35}>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            <Meta label="Scope">
              <ScopeTags scope={p.scope} />
            </Meta>
            <Meta label="Status">
              <StatusDot status={p.status} />
            </Meta>
            <Meta label={p.industry ? "Industry" : "Type"}>{p.industry ?? groupLabels[p.group]}</Meta>
            {p.platform ? (
              <Meta label="Platform">{p.platform.join(" · ")}</Meta>
            ) : p.year ? (
              <Meta label="Year">{p.year}</Meta>
            ) : p.stack?.length ? (
              <Meta label="Built with">{p.stack.slice(0, 2).join(" · ")}</Meta>
            ) : (
              <Meta label="Built at">{p.group === "personal" ? "Independent" : "The Starter Labs"}</Meta>
            )}
          </dl>
        </Reveal>

        {(link || p.repo) && (
          <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink-0 transition-colors hover:bg-signal"
              >
                Visit live {p.group === "automation" || p.group === "internal" ? "tool" : "website"}
                <ArrowUpRight className="size-4" />
              </a>
            )}
            {p.previewUrl && (
              <a
                href={p.previewUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm transition-colors hover:border-fg"
              >
                View new build preview <ArrowUpRight className="size-4" />
              </a>
            )}
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm transition-colors hover:border-fg"
              >
                <GithubIcon className="size-4" /> View code
              </a>
            )}
          </Reveal>
        )}
      </header>

      {/* Media */}
      <div className="container-x mt-16 md:mt-24">
        <Reveal delay={0.2} y={50} className="relative">
          {p.images?.desktop ? (
            <>
              <BrowserFrame src={p.images.desktop} alt={`${p.name} desktop homepage`} url={link} priority sizes="(min-width: 1400px) 1300px, 100vw" />
              {p.images.mobile && (
                <PhoneFrame
                  src={p.images.mobile}
                  alt={`${p.name} mobile homepage`}
                  className="absolute right-[4%] -bottom-[12%] hidden w-[19%] max-w-[250px] md:block"
                />
              )}
            </>
          ) : (
            <div className="aspect-[16/8] overflow-hidden rounded-2xl border border-line"><BrandPlate project={p} size="lg" className="p-8 md:p-12" /></div>
          )}
        </Reveal>
        {p.images?.mobile && (
          <div className="mx-auto mt-10 w-1/2 max-w-[240px] md:hidden">
            <PhoneFrame src={p.images.mobile} alt={`${p.name} mobile homepage`} />
          </div>
        )}
      </div>

      {/* Body */}
      <div className="container-x mt-20 grid gap-12 pb-24 md:mt-32 lg:grid-cols-12">
        <nav aria-label="Case study sections" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-28 space-y-2.5 border-l border-line pl-5 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex gap-3 text-fg-dim transition-colors hover:text-fg">
                  <span className="font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-14 lg:col-span-9">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <Reveal>
                <h2 className="mb-6 flex items-baseline gap-4 text-sm font-medium">
                  <span className="font-mono text-[11px] text-signal">{String(i + 1).padStart(2, "0")}</span>
                  <span className="eyebrow text-fg-muted">{s.title}</span>
                </h2>
                {s.node}
              </Reveal>
            </section>
          ))}
        </div>
      </div>

      {/* Next / previous */}
      {(prev || next) && (
        <nav aria-label="More projects" className="border-t border-line">
          <div className="container-x grid md:grid-cols-2">
            {prev && (
              <Link href={`/projects/${prev.slug}`} className="group border-line py-12 md:border-r md:pr-10">
                <span className="eyebrow">← Previous</span>
                <span className="mt-3 block text-3xl font-medium tracking-tight transition-colors group-hover:text-signal md:text-4xl">
                  {prev.name}
                </span>
              </Link>
            )}
            {next && (
              <Link href={`/projects/${next.slug}`} className="group border-t border-line py-12 text-right md:col-start-2 md:border-t-0 md:pl-10">
                <span className="eyebrow">Next →</span>
                <span className="mt-3 block text-3xl font-medium tracking-tight transition-colors group-hover:text-signal md:text-4xl">
                  {next.name}
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-ink-1 p-5">
      <dt className="eyebrow mb-3">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

function BulletList({ items, accent }: { items: string[]; accent?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className="grid grid-cols-[14px_1fr] gap-3 text-lg leading-relaxed">
          <span className="mt-[0.75em] h-px bg-signal" />
          <span className={accent ? "text-fg" : "text-fg-muted"}>{it}</span>
        </li>
      ))}
    </ul>
  );
}
