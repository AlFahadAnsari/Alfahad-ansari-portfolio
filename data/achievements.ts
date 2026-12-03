import type { Milestone, ProcessStep } from "@/types";

/**
 * Career milestones for the journey timeline.
 * `verified: true` = date backed by LinkedIn, GitHub or the Automation Centre.
 */
export const milestones: Milestone[] = [
  {
    year: "Jan 2024",
    short: "First code",
    title: "My development journey begins",
    detail:
      "First public repositories: calculators, to do lists and form builders. HTML, CSS and JavaScript, one small project at a time.",
    verified: true,
    tags: ["HTML", "CSS", "JavaScript"],
    repos: ["calculator", "To-DO-List", "bmi-calculator", "random-meal-search", "Qr-Generator", "Strong-Password", "Jokes-Genrator", "COUNTER"],
  },
  {
    year: "Feb 2024",
    short: "First role",
    title: "First professional role",
    detail: "MERN Stack Intern at Ntech Global Solutions: real features, real code reviews, real deadlines.",
    verified: true,
    tags: ["React", "Node.js", "MongoDB", "MySQL"],
    role: "ntech",
  },
  {
    year: "May 2024",
    short: "Product dev",
    title: "Real world product development",
    detail:
      "React Developer at Actify Business: a hotel management application and an attendance tracking system, with Redux and REST APIs.",
    verified: true,
    tags: ["React", "Redux", "REST APIs"],
    role: "actify",
  },
  {
    year: "Sep 2024",
    short: "Joined TSL",
    title: "Joined The Starter Labs",
    detail:
      "AI Full Stack Developer: production websites, e-commerce builds, AI projects and Google and Meta API integrations across industries.",
    verified: true,
    tags: ["Next.js", "React", "Shopify", "WordPress", "PostgreSQL", "LLMs", "RAG", "AI projects", "Meta API", "Google APIs", "GA4", "GSC"],
    projects: ["bhor", "von-diamonds", "milo-jewels", "magari"],
  },
  {
    year: "2025",
    short: "Internal systems",
    title: "Expanding across client products and internal systems",
    detail:
      "From client websites to internal systems: an in house ERP, daily and monthly SEO report automation, performance marketing client report dashboards and AI image adaptation.",
    verified: false,
    tags: ["Automation", "Dashboards", "Google APIs", "Prisma"],
    projects: [
      "rhino",
      "seo-reporting-automation",
      "seo-daily-tracker",
      "performance-daily-reporting",
      "performance-monthly-dashboard",
      "ai-image-adapt",
    ],
  },
  {
    year: "2025 to 2026",
    short: "Business automation",
    title: "Business automation and AI powered workflows",
    detail:
      "Built the TSL Automation Centre and the tools inside it, now saving the team 322 hours every month. Plus client dashboards and AI content publishing.",
    verified: false,
    tags: ["Google APIs", "Meta API", "LLMs", "Scheduled jobs"],
    projects: ["tsl-automation-centre", "everest-facade-erp", "spunge-trust-verify", "magari-dashboard", "ai-blog-publisher", "seo-page-optimisation"],
  },
  {
    year: "2026",
    short: "AI video",
    title: "AI video and creative tools",
    detail:
      "ClipThat turns long videos into ready to post clips, alongside an AI video generator and a face swap tool for creative production.",
    verified: false,
    tags: ["LLM pipelines", "Transcription", "AI video", "AI image models"],
    projects: ["clipthat", "video-adapt", "face-swapper"],
  },
];

export const achievements = [
  { value: 322, suffix: " hrs", label: "Team hours saved every month by live automation tools" },
  { value: 3861, suffix: " hrs", label: "Hours saved per year" },
  { value: 2.01, suffix: " FTE", decimals: 2, label: "Team capacity freed (capacity, not headcount)" },
  { value: 26, suffix: "", label: "Client projects built, revamped or maintained" },
  { value: 22, suffix: "", label: "Brands & markets tracked automatically every night" },
  { value: 13, prefix: "₹", suffix: "", label: "Monthly running cost of the live automation stack" },
] as const;

export const process: ProcessStep[] = [
  {
    id: "01",
    title: "Discover",
    description: "Understand the business, the people involved and what success looks like, and suggest ideas that improve the plan before any code is written.",
    outputs: ["Requirements", "Business suggestions", "Success metrics"],
    bar: [0, 1.6],
    milestone: { at: 1.6, label: "Scope & ideas signed" },
  },
  {
    id: "02",
    title: "Plan",
    description: "Define architecture, workflows, database structure and the technical decisions that matter.",
    outputs: ["Architecture", "Data model", "API contracts"],
    bar: [1.2, 2.9],
    milestone: { at: 2.9, label: "Architecture & timeline set" },
  },
  {
    id: "03",
    title: "Design",
    tag: "Wireframe",
    description: "Wireframes first to agree on layout and flow, then responsive, accessible mockups you sign off before development starts.",
    outputs: ["User flows", "Wireframes", "Hi-fi mockups", "Component system", "Responsive layouts"],
    bar: [2.3, 5],
    milestone: { at: 5, label: "Designs signed off" },
  },
  {
    id: "04",
    title: "Develop",
    description: "Build the frontend, backend, APIs and integrations, modular and maintainable, on a staging link you can open any time.",
    outputs: ["Frontend", "Backend & APIs", "Integrations"],
    bar: [3.9, 9.4],
    milestone: { at: 4.7, label: "Staging link live" },
  },
  {
    id: "05",
    title: "Automate",
    description: "Find the repetitive processes around the product and turn them into scheduled, reliable systems.",
    outputs: ["Scheduled jobs", "Reporting pipelines", "AI workflows"],
    bar: [6.4, 9.4],
    milestone: { at: 9.4, label: "Workflows running" },
  },
  {
    id: "06",
    title: "Testing",
    tag: "QA",
    description: "Functional, cross browser and mobile testing, speed, SEO and security checks, then you test on staging and approve before anything goes live.",
    outputs: ["QA checklist", "Cross browser & mobile", "Speed & SEO audit", "Security checks", "Your sign-off (UAT)"],
    bar: [8.4, 10.5],
    milestone: { at: 10.5, label: "QA passed, approved" },
  },
  {
    id: "07",
    title: "Deploy",
    description: "Ship to production on AWS or Vercel: servers, domains, SSL, environments and CI/CD pipelines.",
    outputs: ["AWS / Vercel hosting", "Domains & SSL", "CI/CD"],
    bar: [10.3, 11.1],
    milestone: { at: 11.1, label: "Go-live: AWS / Vercel" },
  },
  {
    id: "08",
    title: "Care",
    description: "Monitor, debug, maintain and keep improving long after launch, every month.",
    outputs: ["Monitoring", "Maintenance", "Iteration"],
    bar: [11.1, 14],
    milestone: { at: 11.1, label: "every month →" },
    recurring: true,
  },
];
