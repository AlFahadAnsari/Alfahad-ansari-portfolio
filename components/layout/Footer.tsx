import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks, personal } from "@/data/personal";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="container-x grid gap-12 pt-20 pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow mb-5">Alfahad Ansari</p>
          <p className="max-w-sm text-lg leading-snug text-fg-muted">
            Full Stack Developer and AI &amp; Automation Engineer, building products and the systems that run
            them, from Mumbai.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-5">Navigate</p>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-fg-muted transition-colors hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/projects" className="text-fg-muted transition-colors hover:text-fg">
                All projects
              </Link>
            </li>
            <li>
              <Link href="/journey" className="text-fg-muted transition-colors hover:text-fg">
                Full journey
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="eyebrow mb-5">Elsewhere</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href={personal.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-fg-muted hover:text-fg">
                GitHub <ArrowUpRight className="size-3.5" />
              </a>
            </li>
            <li>
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-fg-muted hover:text-fg">
                LinkedIn <ArrowUpRight className="size-3.5" />
              </a>
            </li>
            {personal.email && (
              <li>
                <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-1.5 text-fg-muted hover:text-fg">
                  {personal.email}
                </a>
              </li>
            )}
            <li>
              <a href={`tel:+${personal.phoneIntl}`} className="inline-flex items-center gap-1.5 text-fg-muted hover:text-fg">
                {personal.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div aria-hidden className="container-x select-none">
        <p className="display translate-y-[18%] text-center text-[clamp(3rem,11.5vw,11.5rem)] whitespace-nowrap text-ink-2">
          Alfahad Ansari
        </p>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-fg-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {personal.name}. Designed &amp; built from scratch.</p>
          <p className="font-mono">Next.js · TypeScript · GSAP · Three.js</p>
        </div>
      </div>
    </footer>
  );
}
