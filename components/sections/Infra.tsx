"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Activity, Check, Database, GitBranch, Globe, Server, Terminal, Workflow } from "lucide-react";
import { deployScript, infraChecklist, infraColumns, type InfraColumn } from "@/data/infra";
import { WireCorners } from "@/components/ui/WireCorners";
import { SectionHeading, accent } from "./SectionHeading";
import { cn } from "@/lib/utils";

const ICONS: Record<InfraColumn["icon"], typeof Server> = {
  code: GitBranch,
  pipeline: Workflow,
  edge: Globe,
  compute: Server,
  data: Database,
  ops: Activity,
};

/** Cloud & infra: a wireframe release path from git push to production, plus a live deploy terminal. */
export function Infra() {
  const frame = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, { margin: "-15% 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);

  // A release walks the pipeline, one stage at a time.
  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setStage((s) => (s + 1) % (infraColumns.length + 1)), 1100);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <section id="infra" className="relative border-t border-line py-12 md:py-16">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Cloud & Infrastructure"
          title={["From", accent("git push"), "to production."]}
          intro="No zip files handed over. I set up the servers, pipelines, domains and data, ship to AWS or Vercel, and keep it all running."
        />

        <div ref={frame} className="relative rounded-2xl border border-line bg-ink-1/60 p-4 md:p-6">
          <WireCorners />
          <div aria-hidden className="blueprint pointer-events-none absolute inset-0 rounded-2xl opacity-60" />

          {/* release path */}
          <div className="relative">
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-fg-dim uppercase">
              <span>Fig. 06 · release path</span>
              <span className="flex items-center gap-2">
                <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" /> release_{String(42 + (stage % 3)).padStart(3, "0")}
              </span>
            </div>

            <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-row lg:items-stretch lg:gap-0">
              {infraColumns.map((col, i) => {
                const Icon = ICONS[col.icon];
                const lit = reduce || stage > i;
                const current = !reduce && stage === i + 1;
                return (
                  <Fragment key={col.id}>
                    <li className="min-w-0 lg:flex-1">
                      <div
                        data-spotlight
                        className={cn(
                          "spotlight h-full rounded-xl bg-ink-0/70 p-3 transition-[border-color,box-shadow] duration-500",
                          current ? "border border-signal shadow-[0_0_30px_-8px_rgb(var(--signal-rgb)/0.6)]" : lit ? "border border-signal/50" : "wire",
                        )}
                      >
                        <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-fg-dim uppercase">
                          <Icon className={cn("size-3.5 transition-colors", lit ? "text-signal" : "text-fg-dim")} />
                          {String(i + 1).padStart(2, "0")} · {col.title}
                        </p>
                        <ul className="mt-3 space-y-1.5">
                          {col.nodes.map((n) => (
                            <li key={n.label} className="rounded-md border border-line bg-ink-1 px-2.5 py-2">
                              <span className="block text-[13px] leading-tight">{n.label}</span>
                              <span className="block text-[11px] leading-snug text-fg-dim">{n.detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                    {i < infraColumns.length - 1 && (
                      <li aria-hidden className="relative hidden items-center justify-center lg:flex lg:w-6">
                        <span className="h-px w-full border-t border-dashed border-signal/40" />
                        {current && (
                          <motion.span
                            layoutId="packet"
                            className="absolute size-2 rounded-full bg-signal shadow-[0_0_12px_3px_rgb(var(--signal-rgb)/0.7)]"
                          />
                        )}
                      </li>
                    )}
                  </Fragment>
                );
              })}
            </ol>
          </div>

          {/* terminal + checklist */}
          <div className="relative mt-5 grid gap-4 lg:grid-cols-12">
            <DeployTerminal run={inView && !reduce} />
            <div className="rounded-xl bg-ink-0/70 p-4 lg:col-span-5 wire">
              <p className="font-mono text-[10px] tracking-[0.16em] text-signal uppercase">What I set up</p>
              <ul className="mt-3 space-y-2">
                {infraChecklist.map((c, i) => (
                  <motion.li
                    key={c}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-2.5 text-sm text-fg-muted"
                  >
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-[4px] border border-signal/60 text-signal">
                      <Check className="size-3" />
                    </span>
                    {c}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Types out a deploy, line by line, then loops. */
function DeployTerminal({ run }: { run: boolean }) {
  const [lines, setLines] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!run) return;
    const line = deployScript[lines];
    if (!line) {
      const t = setTimeout(() => {
        setLines(0);
        setChars(0);
      }, 2600);
      return () => clearTimeout(t);
    }
    if (line.kind === "cmd" && chars < line.text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 22);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLines((l) => l + 1);
      setChars(0);
    }, line.kind === "cmd" ? 380 : 520);
    return () => clearTimeout(t);
  }, [run, lines, chars]);

  const shown = run ? deployScript.slice(0, lines + 1) : deployScript;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[#0d0c0a] lg:col-span-7">
      <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-signal/80" />
          <span className="size-2.5 rounded-full bg-ink-3" />
          <span className="size-2.5 rounded-full bg-ink-3" />
        </span>
        <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-fg-dim">
          <Terminal className="size-3.5" /> deploy · production
        </span>
      </div>
      <pre className="h-[264px] overflow-hidden px-4 py-3 font-mono text-[12.5px] leading-[1.75]" aria-label="Example deploy log">
        {shown.map((l, i) => {
          const typing = run && i === lines && l.kind === "cmd";
          const text = typing ? l.text.slice(0, chars) : l.text;
          return (
            <div key={i} className={cn(l.kind === "ok" ? "text-emerald-400" : l.kind === "info" ? "text-fg-dim" : "text-fg")}>
              {l.kind === "cmd" && <span className="text-signal">$ </span>}
              {l.kind === "ok" && "✓ "}
              {text}
              {typing && <span className="ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-signal" />}
            </div>
          );
        })}
      </pre>
    </div>
  );
}
