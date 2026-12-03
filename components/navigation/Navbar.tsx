"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";
import { navLinks, personal } from "@/data/personal";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useAnchorNav } from "./useAnchorNav";
import { cn } from "@/lib/utils";

/** Sections observed for the active nav pill; sub-sections map onto their nav item. */
const SECTION_IDS = ["top", "about", "work", "automation", "infra", "experience", "skills", "process", "contact"];
const NAV_FOR: Record<string, string> = { infra: "automation", skills: "experience", process: "experience" };

export function Navbar() {
  const pathname = usePathname();
  const onAnchor = useAnchorNav();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string>("top");
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 640 && y > prev && !open);
  });

  // Highlight the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== "/") return;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => en.isIntersecting && setActive(NAV_FOR[en.target.id] ?? en.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const isActive = (href: string) => {
    if (pathname !== "/") return (href === "/#work" && pathname.startsWith("/projects")) || (href === "/journey" && pathname === "/journey");
    const id = href.split("#")[1];
    return id === active || (id === "top" && active === "top");
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -96 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled ? "border-b border-line bg-ink-0/70 backdrop-blur-xl" : "border-b border-transparent",
        )}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between gap-6">
          <Link
            href="/#top"
            onClick={(e) => onAnchor(e, "/#top")}
            className="group flex items-center gap-3"
            aria-label={`${personal.name}, home`}
          >
            <span className="grid size-8 place-items-center rounded-full border border-line-strong font-mono text-[11px] tracking-tight transition-colors group-hover:border-signal group-hover:text-signal">
              AA
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              {personal.name}
              <span className="ml-2 text-fg-dim">/ {personal.title}</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-line bg-ink-1/60 p-1 backdrop-blur-md md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={(e) => onAnchor(e, l.href)}
                  className={cn(
                    "relative isolate block rounded-full px-3.5 py-1.5 text-[13px] text-fg-muted transition-colors hover:text-fg",
                    isActive(l.href) && "text-fg",
                  )}
                >
                  {isActive(l.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-ink-3"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/#contact"
              onClick={(e) => onAnchor(e, "/#contact")}
              className="hidden items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-[13px] font-medium text-ink-0 transition-colors hover:bg-signal sm:inline-flex"
            >
              Let&apos;s talk <ArrowUpRight className="size-3.5" />
            </Link>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                className="grid size-10 place-items-center rounded-full border border-line-strong md:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="right" className="w-full border-line bg-ink-0 p-0 sm:max-w-sm">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex h-full flex-col px-6 pt-20 pb-10">
                  <ul className="space-y-1">
                    {navLinks.map((l, i) => (
                      <li key={l.href}>
                        <SheetClose
                          render={
                            <Link
                              href={l.href}
                              onClick={(e) => onAnchor(e, l.href)}
                              className="flex items-baseline gap-4 border-b border-line py-4 text-3xl font-medium tracking-tight"
                            />
                          }
                        >
                          <span className="font-mono text-xs text-fg-dim">0{i + 1}</span>
                          {l.label}
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex gap-4 text-sm text-fg-muted">
                    <a href={personal.github} target="_blank" rel="noreferrer" className="hover:text-fg">
                      GitHub
                    </a>
                    <a href={personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
      <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-signal/0 via-signal to-signal" />
    </motion.header>
  );
}
