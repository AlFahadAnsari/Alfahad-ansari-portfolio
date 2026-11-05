/**
 * "What I can build", services shown in the About section.
 * `examples` are project slugs from data/projects.ts (proof for each claim).
 */
export interface Service {
  id: string;
  pillar: "Build" | "Automate" | "Innovate";
  title: string;
  body: string;
  stack: string[];
  examples: string[];
}

export const services: Service[] = [
  {
    id: "end-to-end",
    pillar: "Build",
    title: "End to end delivery & business ideas",
    body: "One person from idea to launch: business discovery and suggestions, requirements, design, development, AWS deployment, automation and ongoing support.",
    stack: ["Consulting", "Architecture", "AWS", "CI/CD", "Support"],
    examples: ["everest-facade-erp", "spunge-trust-verify", "bhor"],
  },
  {
    id: "custom-websites",
    pillar: "Build",
    title: "Custom-coded websites",
    body: "Hand-coded brand and marketing sites that are fast, responsive and animated. No page-builder templates.",
    stack: ["Next.js", "React", "Tailwind CSS", "GSAP"],
    examples: ["bhor", "peru-india", "ss-associates", "classic-digital"],
  },
  {
    id: "shopify",
    pillar: "Build",
    title: "Shopify e-commerce",
    body: "Store builds and revamps, custom Liquid sections, theme work, app integrations and ongoing store care.",
    stack: ["Shopify", "Liquid", "Tailwind CSS", "Shopify API"],
    examples: ["von-diamonds", "milo-jewels", "spunge", "bombased", "magari"],
  },
  {
    id: "wordpress",
    pillar: "Build",
    title: "WordPress & WooCommerce",
    body: "Content sites, course platforms and WooCommerce stores that I build, revamp and maintain.",
    stack: ["WordPress", "Elementor", "WooCommerce"],
    examples: ["ankita-jagtiani-courses", "bils", "asta-technologies"],
  },
  {
    id: "backend",
    pillar: "Build",
    title: "Backend & APIs",
    body: "REST APIs, authentication, database design and the business logic behind the interface.",
    stack: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Prisma"],
    examples: ["everest-facade-erp", "spunge-trust-verify", "magari-dashboard"],
  },
  {
    id: "web-apps",
    pillar: "Build",
    title: "Web apps, dashboards & SaaS",
    body: "Full-stack products: client dashboards, ERPs, admin panels and internal platforms.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    examples: ["everest-facade-erp", "magari-dashboard", "tsl-automation-centre"],
  },
  {
    id: "automation",
    pillar: "Automate",
    title: "Reporting & workflow automation",
    body: "Scheduled jobs that pull Google and Meta data into the sheets, reports and dashboards teams already use.",
    stack: ["GA4", "Search Console", "Google Ads API", "Meta API", "Sheets API"],
    examples: ["seo-reporting-automation", "performance-daily-reporting", "seo-daily-tracker"],
  },
  {
    id: "ai",
    pillar: "Innovate",
    title: "AI features & chatbots",
    body: "LLM-powered features, RAG chatbots and AI pipelines built on Claude, OpenRouter and other model APIs.",
    stack: ["LLMs", "RAG", "Claude API", "OpenRouter"],
    examples: ["ai-image-adapt", "clipthat", "ai-blog-publisher"],
  },
  {
    id: "care",
    pillar: "Build",
    title: "Maintenance & improvements",
    body: "Keeping live sites healthy after launch: fixes, updates, new sections and steady improvements.",
    stack: ["Shopify", "WordPress", "Next.js"],
    examples: ["locobuzz", "anemos", "bils"],
  },
];
