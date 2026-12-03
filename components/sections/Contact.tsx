import { ArrowUpRight, Briefcase, Download, Mail, MessageCircle, Phone, Rocket } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "@/components/ui/brand-icons";
import { personal } from "@/data/personal";
import { Magnetic } from "@/components/animations/Magnetic";
import { Reveal } from "@/components/animations/Reveal";
import { SplitText } from "@/components/animations/SplitText";
import { LocalTime } from "@/components/hero/LocalTime";

/** Two clear paths: hiring managers and freelance clients. */
export function Contact() {
  const paths = [
    {
      Icon: Briefcase,
      eyebrow: "Hiring",
      title: "Looking for a full stack or AI automation engineer?",
      body: "Full time roles where I can own products end to end: frontend, backend, automation, AI features and AWS deployment.",
      primary: { label: "Connect on LinkedIn", href: personal.linkedin },
      secondary: personal.resume ? { label: "Download resume", href: personal.resume, Icon: Download } : { label: "View GitHub", href: personal.github, Icon: Github },
    },
    {
      Icon: Rocket,
      eyebrow: "Freelance",
      title: "Have a website, store, ERP or automation in mind?",
      body: "From business idea to launch: custom websites, Shopify stores, ERPs, dashboards, AI chatbots and automation, built and deployed end to end.",
      primary: personal.email
        ? { label: "Email me your project", href: `mailto:${personal.email}?subject=Project enquiry` }
        : { label: "Message me on LinkedIn", href: personal.linkedin },
      secondary: { label: "See selected work", href: "/#work", Icon: ArrowUpRight },
    },
  ];

  const links = [
    { label: "Call", sub: personal.phone, href: `tel:+${personal.phoneIntl}`, Icon: Phone },
    { label: "WhatsApp", sub: personal.phone, href: `https://wa.me/${personal.phoneIntl}`, Icon: MessageCircle },
    { label: "LinkedIn", sub: "linkedin.com/in/alfahad-ansari", href: personal.linkedin, Icon: Linkedin },
    { label: "GitHub", sub: "github.com/alfahadansari", href: personal.github, Icon: Github },
    ...(personal.email ? [{ label: "Email", sub: personal.email, href: `mailto:${personal.email}`, Icon: Mail }] : []),
  ];

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-14 md:py-20">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden className="absolute bottom-[-30%] left-1/2 -z-10 size-[80vmin] -translate-x-1/2 rounded-full bg-signal/10 blur-[140px]" />

      <div className="container-x">
        <Reveal className="mb-6 flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.14em] text-signal">09</span>
          <span className="h-px w-10 bg-line-strong" />
          <span className="eyebrow">Contact</span>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="text-[clamp(2.4rem,6vw,5.75rem)] leading-[0.95] font-medium tracking-[-0.05em] md:col-span-8">
            <SplitText
              stagger={0.05}
              text={["Have an Idea?", "Let's Build Something", { text: "Meaningful.", className: "serif-accent text-signal" }]}
            />
          </h2>
          <Reveal className="md:col-span-4">
            <div className="mb-4 flex items-center gap-3">
              <span className="relative grid size-14 shrink-0 place-items-center rounded-full border border-signal/50 bg-signal-soft font-mono text-sm tracking-[0.08em] text-signal">
                AA
                <span className="absolute right-0 bottom-0 size-3.5 rounded-full border-2 border-ink-0 bg-emerald-400" />
              </span>
              <span>
                <span className="block font-medium">{personal.name}</span>
                <span className="block text-xs text-fg-dim">{personal.title} · {personal.subtitle}</span>
              </span>
            </div>
            <p className="flex items-center gap-2.5 text-sm text-fg-muted">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              {personal.availability}
            </p>
            <p className="mt-3 font-mono text-xs tracking-[0.12em] text-fg-dim uppercase">
              {personal.location} · <LocalTime />
            </p>
          </Reveal>
        </div>

        {/* Two paths */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {paths.map(({ Icon, eyebrow, title, body, primary, secondary }, i) => (
            <Reveal key={eyebrow} delay={i * 0.08}>
              <div data-spotlight className="spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-ink-1 p-7 transition-colors hover:border-signal/40 md:p-9">
                <div aria-hidden className="absolute -top-20 -right-20 size-56 rounded-full bg-signal/10 blur-[70px]" />
                <span className="grid size-11 place-items-center rounded-full border border-signal/40 text-signal">
                  <Icon className="size-4" />
                </span>
                <p className="mt-6 font-mono text-[11px] tracking-[0.14em] text-signal uppercase">{eyebrow}</p>
                <h3 className="mt-2 text-2xl leading-tight font-medium tracking-tight md:text-[28px]">{title}</h3>
                <p className="mt-3 leading-relaxed text-fg-muted">{body}</p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                  <Magnetic>
                    <a
                      href={primary.href}
                      target={primary.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="btn-shine inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink-0 transition-colors hover:bg-signal"
                    >
                      {primary.label} <ArrowUpRight className="size-4" />
                    </a>
                  </Magnetic>
                  <a
                    href={secondary.href}
                    target={secondary.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm transition-colors hover:border-fg"
                  >
                    <secondary.Icon className="size-4" /> {secondary.label}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Elsewhere */}
        <ul className="mt-10 flex flex-wrap gap-3">
          {links.map(({ label, sub, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-line px-4 py-2.5 transition-colors hover:border-signal/50"
              >
                <Icon className="size-4 text-fg-dim transition-colors group-hover:text-signal" />
                <span className="text-sm">{label}</span>
                <span className="hidden font-mono text-[11px] text-fg-dim sm:inline">{sub}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
