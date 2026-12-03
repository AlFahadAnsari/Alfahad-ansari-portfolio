"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { automations } from "@/data/automation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArchitectureDiagram } from "@/components/case-studies/ArchitectureDiagram";
import { WorkflowSteps } from "@/components/case-studies/WorkflowSteps";
import { BeforeAfter } from "@/components/case-studies/BeforeAfter";
import { ImpactStrip } from "@/components/case-studies/ImpactStrip";
import { EASE_OUT_EXPO } from "@/lib/animations/easing";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "problem", label: "Problem" },
  { id: "manual", label: "Manual workflow" },
  { id: "solution", label: "Solution" },
  { id: "architecture", label: "Architecture" },
  { id: "stack", label: "Technologies" },
  { id: "workflow", label: "Workflow" },
  { id: "impact", label: "Impact" },
] as const;

/** Interactive engineering-report view: pick a tool, step through its case study. */
export function AutomationExplorer() {
  const [slug, setSlug] = useState(automations[0].slug);
  const [tab, setTab] = useState<string>("problem");
  const a = automations.find((x) => x.slug === slug)!;
  const live = automations.filter((x) => x.status === "live");
  const dev = automations.filter((x) => x.status === "in-development");

  const select = (s: string) => {
    setSlug(s);
    setTab("problem");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Selector */}
      <div className="lg:col-span-4">
        <p className="eyebrow mb-4">Live tools</p>
        <ul className="space-y-2">
          {live.map((x, i) => (
            <li key={x.slug}>
              <ToolButton active={x.slug === slug} onClick={() => select(x.slug)} index={i + 1} name={x.name} dept={x.department} hours={x.impact.hoursPerMonth} />
            </li>
          ))}
        </ul>
        <p className="eyebrow mt-8 mb-4">In development · projected</p>
        <ul className="space-y-2">
          {dev.map((x, i) => (
            <li key={x.slug}>
              <ToolButton active={x.slug === slug} onClick={() => select(x.slug)} index={live.length + i + 1} name={x.name} dept={x.department} hours={x.impact.hoursPerMonth} projected />
            </li>
          ))}
        </ul>
      </div>

      {/* Panel */}
      <div data-spotlight className="spotlight min-w-0 rounded-3xl border border-line bg-ink-1 lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={a.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line p-6 md:p-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-fg-dim uppercase">
                  {a.department} · {a.status === "live" ? "Live" : "In development"}
                </p>
                <h3 className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] leading-tight font-medium tracking-[-0.03em]">{a.name}</h3>
                <p className="mt-1.5 text-fg-muted">{a.short}</p>
              </div>
              <div className="text-right">
                <p className={cn("text-4xl font-semibold tracking-[-0.04em]", a.status === "live" ? "text-signal" : "text-fg-muted")}>
                  {a.impact.hoursPerMonth}
                  <span className="ml-1 text-base font-medium text-fg-dim">hrs/mo</span>
                </p>
                <p className="mt-1 text-xs text-fg-dim">{a.status === "live" ? "saved" : "projected"}</p>
              </div>
            </div>

            <Tabs value={tab} onValueChange={(v) => setTab(String(v))} className="flex-col gap-0">
              <TabsList
                variant="line"
                className="no-scrollbar h-auto w-full justify-start gap-0 overflow-x-auto border-b border-line px-4 md:px-6"
              >
                {TABS.map((t, i) => (
                  <TabsTrigger
                    key={t.id}
                    value={t.id}
                    className="h-12 flex-none px-3 text-[13px] after:bottom-0 data-active:text-fg data-active:after:bg-signal"
                  >
                    <span className="mr-1.5 font-mono text-[10px] text-fg-dim">{i + 1}</span>
                    {t.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="min-h-[340px] p-6 md:p-8">
                <TabsContent value="problem">
                  <p className="max-w-2xl text-xl leading-relaxed md:text-2xl">{a.problem}</p>
                </TabsContent>
                <TabsContent value="manual">
                  <BeforeAfter before={a.before} after={a.after} />
                </TabsContent>
                <TabsContent value="solution">
                  <p className="max-w-2xl text-lg leading-relaxed">{a.solution}</p>
                  {a.notes?.map((n) => (
                    <p key={n} className="mt-6 max-w-2xl border-l-2 border-line-strong pl-4 text-sm text-fg-dim">
                      {n}
                    </p>
                  ))}
                </TabsContent>
                <TabsContent value="architecture">
                  <ArchitectureDiagram columns={a.architecture} />
                </TabsContent>
                <TabsContent value="stack">
                  <ul className="flex flex-wrap gap-2">
                    {a.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line-strong bg-ink-2 px-4 py-2 text-sm">
                        {s}
                      </li>
                    ))}
                  </ul>
                </TabsContent>
                <TabsContent value="workflow">
                  <WorkflowSteps steps={a.workflow} />
                </TabsContent>
                <TabsContent value="impact">
                  <ImpactStrip automation={a} />
                </TabsContent>
              </div>
            </Tabs>

            <div className="flex flex-wrap items-center gap-4 border-t border-line px-6 py-5 md:px-8">
              <Link
                href={`/projects/${a.projectSlug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-[13px] font-medium text-ink-0 transition-colors hover:bg-signal"
              >
                Open full case study <ArrowUpRight className="size-3.5" />
              </Link>
              {a.url && (
                <a href={a.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[13px] text-fg-muted hover:text-fg">
                  Open tool <ArrowUpRight className="size-3.5" />
                </a>
              )}
              <div className="ml-auto flex gap-1">
                {TABS.map((t) => (
                  <span key={t.id} className={cn("h-1 w-4 rounded-full transition-colors", tab === t.id ? "bg-signal" : "bg-ink-3")} />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ToolButton({
  active,
  onClick,
  index,
  name,
  dept,
  hours,
  projected,
}: {
  active: boolean;
  onClick: () => void;
  index: number;
  name: string;
  dept: string;
  hours: number;
  projected?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 overflow-hidden rounded-2xl border px-4 py-4 text-left transition-colors",
        active ? "border-line-strong bg-ink-2" : "border-line hover:border-line-strong",
        projected && "border-dashed",
      )}
    >
      {active && (
        <motion.span layoutId="tool-indicator" className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-signal" />
      )}
      <span className="font-mono text-[11px] text-fg-dim">{String(index).padStart(2, "0")}</span>
      <span>
        <span className={cn("block text-[15px] font-medium transition-colors", active && "text-fg")}>{name}</span>
        <span className="block text-xs text-fg-dim">{dept}</span>
      </span>
      <span className={cn("tabular text-sm", projected ? "text-fg-dim" : active ? "text-signal" : "text-fg-muted")}>
        {projected ? "~" : ""}
        {hours}h
      </span>
    </button>
  );
}
