import type { SkillGroup } from "@/types";

/**
 * `production` = used in shipped work (client sites, live internal tools).
 * `exploring`  = personal projects, learning and experimentation.
 * TODO: move items between the two lists to match your real experience.
 */
export const skills: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Interfaces, component systems and state.",
    production: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Shadcn UI", "Redux", "React Hook Form", "Vite"],
    exploring: ["Zod", "TanStack Table", "Recharts", "GSAP", "Three.js"],
  },
  {
    id: "backend",
    label: "Backend",
    description: "APIs, business logic and integrations.",
    production: ["Node.js", "Express.js", "REST APIs", "Prisma", "Scheduled jobs / cron", "Webhooks"],
    exploring: ["Drizzle ORM", "JWT auth", "Nodemailer"],
  },
  {
    id: "ai",
    label: "AI & LLMs",
    description: "Models, retrieval and AI features inside real products.",
    production: ["LLM integrations", "Claude API", "OpenRouter API", "RAG", "AI chatbots", "Prompt engineering", "AI image pipelines"],
    exploring: ["LangChain", "Semantic search", "Vector databases", "Embeddings", "OCR (Tesseract.js)", "Genkit"],
  },
  {
    id: "marketing-apis",
    label: "Google & Meta APIs",
    description: "The data sources behind the automation work.",
    production: ["GA4 API", "Google Search Console API", "Google Ads API", "Keyword Planner API", "Google Sheets API", "Meta Marketing API"],
    exploring: ["Shopify Admin API", "WordPress REST API"],
  },
  {
    id: "data",
    label: "Databases",
    description: "Schemas, queries and data workflows.",
    production: ["PostgreSQL", "MongoDB", "MySQL"],
    exploring: ["Firebase", "Vector databases"],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    description: "End to end deployment: servers, domains, SSL and pipelines.",
    production: ["AWS EC2", "AWS S3", "Vercel", "Netlify", "Nginx", "PM2", "Domains, DNS & SSL", "GitHub Actions", "CI/CD", "Git & GitHub"],
    exploring: ["Docker", "Cloudflare"],
  },
  {
    id: "platforms",
    label: "Commerce & CMS",
    description: "Platforms for client storefronts and content sites.",
    production: ["Shopify", "Liquid", "WordPress", "WooCommerce", "Elementor"],
    exploring: ["Headless Shopify"],
  },
];

/** Shown in the hero marquee. */
export const shippingWith = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "LLMs",
  "RAG",
  "Claude API",
  "OpenRouter",
  "AI chatbots",
  "GA4",
  "Search Console",
  "Google Ads API",
  "Meta API",
  "Shopify",
  "WordPress",
  "AWS",
  "Vercel",
];
