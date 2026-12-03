import { SplitText } from "@/components/animations/SplitText";
import { Reveal } from "@/components/animations/Reveal";
import { ScrambleText } from "@/components/animations/ScrambleText";
import { cn } from "@/lib/utils";

type Segment = string | { text: string; className?: string };

interface SectionHeadingProps {
  index: string;
  label: string;
  title: Segment[];
  intro?: string;
  className?: string;
  align?: "split" | "stack";
}

/** Numbered editorial heading used at the top of every section. */
export function SectionHeading({ index, label, title, intro, className, align = "split" }: SectionHeadingProps) {
  return (
    <header className={cn("mb-8 md:mb-10", className)}>
      <Reveal className="mb-6 flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[0.14em] text-signal">{index}</span>
        <span className="h-px w-10 bg-gradient-to-r from-signal to-line-strong" />
        <ScrambleText text={label} className="eyebrow" />
      </Reveal>
      <div className={cn("grid gap-8", align === "split" && "md:grid-cols-12 md:items-end")}>
        <h2
          className={cn(
            "text-[clamp(2rem,4.2vw,3.6rem)] leading-[1] font-medium tracking-[-0.045em]",
            align === "split" ? "md:col-span-8" : "max-w-5xl",
          )}
        >
          <SplitText text={title} stagger={0.04} />
        </h2>
        {intro && (
          <Reveal delay={0.15} className={cn(align === "split" ? "md:col-span-4" : "max-w-2xl")}>
            <p className="text-base leading-relaxed text-fg-muted md:text-[17px]">{intro}</p>
          </Reveal>
        )}
      </div>
    </header>
  );
}

export const accent = (text: string) => ({ text, className: "serif-accent text-signal" });
