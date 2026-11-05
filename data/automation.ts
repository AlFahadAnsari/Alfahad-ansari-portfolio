import type { Automation } from "@/types";

/**
 * Source of truth: TSL Automation Centre (tsl-automation-centre.vercel.app).
 * FTE = capacity freed at 160 hrs per FTE-month, not headcount.
 * Achieved (live) and projected (in-development) figures are kept apart on purpose.
 */
export const automations: Automation[] = [
  {
    slug: "seo-reporting",
    projectSlug: "seo-reporting-automation",
    name: "SEO Reporting Automation",
    short: "Monthly client SEO reports, written automatically.",
    department: "SEO",
    status: "live",
    url: "https://monthly-report-seo.vercel.app/",
    problem:
      "Monthly client reporting took three to four days of every SEO executive's month: manual, repetitive, and landing on every brand at the same time.",
    before: [
      "Export Search Console query and page data for each brand by hand",
      "Export Analytics sessions, users and conversions",
      "Paste both into each brand's reporting spreadsheet",
      "Re-check every date range",
      "Format, write commentary and send",
    ],
    solution:
      "A scheduled job runs on the first working day of every month, pulls Search Console and Analytics data and writes it straight into the existing brand sheets. Same layout, so nothing downstream had to change.",
    after: [
      "Scheduled job triggers on the first working day",
      "Search Console + Analytics data pulled per brand",
      "Written into the existing client sheets",
      "Executive reviews, adds commentary and sends",
    ],
    workflow: ["Manual data exports", "Data processing", "Automated reporting", "Existing client sheets"],
    stack: ["Google Search Console API", "Google Analytics API", "Scheduled jobs", "Google Sheets", "Vercel"],
    architecture: [
      { label: "Sources", nodes: ["Search Console API", "Analytics API"] },
      { label: "Engine", nodes: ["Scheduled job", "Per-brand mapping"] },
      { label: "Output", nodes: ["Client report sheets", "Executive review"] },
    ],
    impact: {
      hoursPerMonth: 156,
      hoursPerYear: 1872,
      fte: 0.98,
      costPerMonth: 0,
      calculation: "26 hrs saved per report × 6 reports / month",
    },
  },
  {
    slug: "pm-daily-report",
    projectSlug: "performance-daily-reporting",
    name: "Performance Marketing Client Dashboard",
    short: "Brand ad reports from Google Ads and Meta, with role based access and public links.",
    department: "Performance Marketing",
    status: "live",
    url: "https://perfomance-daily-tracker.vercel.app",
    problem:
      "Each brand's monthly report sheet was filled by hand from Google Ads and Meta, day by day, platform by platform. It took a morning per brand, and the tabs often disagreed with each other, including the sheet the client sees.",
    before: [
      "Ten manual steps across Google Ads and Meta Ads Manager",
      "Retype figures into Daily Tracker, Weekly Report and KPI tabs",
      "Check and correct the numbers by hand",
      "Repeat for every brand, every month",
    ],
    solution:
      "A web dashboard that fetches each brand's metrics from the Google Ads and Meta Marketing APIs and fills the report in that brand's own layout. Every metric is defined once, so ratios match across every table and tab. Role based access controls who sees which brands, and any brand's report can be shared with the client through a public link.",
    after: [
      "Sign in, pick the brand and month",
      "Fetch metrics from Google Ads + Meta",
      "Review the report and add observations",
      "Download as PDF or .xlsx",
      "Share a public link for any brand with the client",
    ],
    workflow: ["Sign in by role", "Select brand & month", "Fetch metrics", "Add observations", "Export or share link"],
    stack: [
      "Google Ads API",
      "Meta Marketing API",
      "Automated metric collection",
      "Per-brand layout config",
      "PDF export",
      "Excel export",
      "Role based access control",
      "Public share links",
    ],
    architecture: [
      { label: "Sources", nodes: ["Google Ads API", "Meta Marketing API"] },
      { label: "Engine", nodes: ["Metric definitions", "Per-brand layout config", "Role based access"] },
      { label: "Output", nodes: ["Client dashboard", "Public brand links", "PDF / .xlsx export"] },
    ],
    impact: {
      hoursPerMonth: 101,
      hoursPerYear: 1212,
      fte: 0.63,
      costPerMonth: 0,
      calculation: "20 min saved per daily report × ~303 reports / month (14 brand sheets a day)",
    },
  },
  {
    slug: "seo-daily-tracker",
    projectSlug: "seo-daily-tracker",
    name: "SEO Daily Tracker",
    short: "22 brands and markets, tracked every evening at 8 pm.",
    department: "SEO",
    status: "live",
    url: "https://monthly-report-seo.vercel.app/daily",
    problem:
      "The daily SEO tracker for 22 brands and markets was filled by hand, about two hours a day. Definitions varied, numbers landed in the wrong row or month, and Search Console revisions were missed.",
    before: [
      "Find the brand's row in the sheet",
      "Open GA4 and Search Console, set dates and filters",
      "Type four numbers, then repeat for 22 brands",
      "Build each new month's layout and weekly AI-platform tables by hand",
    ],
    solution:
      "A scheduled job fills yesterday's numbers for all 22 brands every evening, builds new month tabs automatically, and re-fetches earlier periods to pick up revised Search Console data. Every run is logged.",
    after: [
      "8 pm job fills yesterday's numbers for all 22 brands",
      "New month tabs and weekly AI-platform tables created automatically",
      "Re-fetches on the 8th, 15th, 22nd and 4th to capture revisions",
      "Preview or write any date range from the web UI",
    ],
    workflow: ["8 pm trigger", "Fetch GA4 + Search Console", "Write to sheets", "Re-fetch revisions", "Run log"],
    stack: ["GA4 API", "Search Console API", "Google Sheets", "Scheduled automation", "Vercel"],
    architecture: [
      { label: "Sources", nodes: ["GA4 API", "Search Console API"] },
      { label: "Engine", nodes: ["Nightly scheduler", "Revision re-fetch", "Run log"] },
      { label: "Output", nodes: ["Daily performance sheets", "Weekly AI-traffic tables"] },
    ],
    impact: {
      hoursPerMonth: 40,
      hoursPerYear: 476,
      fte: 0.25,
      costPerMonth: 0,
      calculation: "5 min saved per entry × ~476 entries / month",
    },
    notes: [
      "Excludes weekly AI-table work (~16 hrs/month), month-layout building and error fixing, so the real saving is higher.",
    ],
  },
  {
    slug: "ai-image-adapt",
    projectSlug: "ai-image-adapt",
    name: "AI Image Adapt",
    short: "One master creative → every placement and size.",
    department: "Creative",
    status: "live",
    url: "https://ai-image-adaption.vercel.app/",
    problem:
      "Every campaign creative had to be re-laid out by hand for each placement and size. That time never went into the creative itself.",
    before: [
      "Receive the master and open the working file",
      "Resize by hand",
      "Reposition subject, logo and copy",
      "Export and name each variant",
      "Check the set against the placement spec",
    ],
    solution:
      "An AI pipeline detects the focal point and layout of the master creative and generates each adaptation automatically, so the designer reviews a finished set instead of building one. Outputs can be refined with text prompts.",
    after: [
      "Upload the master creative",
      "Select the placement set",
      "Review generated adaptations",
      "Export",
    ],
    workflow: ["Upload master creative", "Select placement sizes", "Generate adaptations", "Review", "Export"],
    stack: ["AI / LLM image pipeline", "Focal-point detection", "Prompt-based refinement", "Vercel"],
    architecture: [
      { label: "Input", nodes: ["Master creative", "Placement set"] },
      { label: "Engine", nodes: ["Focal-point + layout detection", "AI image generation"] },
      { label: "Output", nodes: ["Sized adaptations", "Designer review & export"] },
    ],
    impact: {
      hoursPerMonth: 25,
      hoursPerYear: 300,
      fte: 0.16,
      costPerMonth: 13,
      calculation: "30 min saved per image × 50 images / month · ₹0.26 per image",
    },
  },
  {
    slug: "clipthat",
    projectSlug: "clipthat",
    name: "ClipThat",
    short: "Long-form video → 6 to 8 clip-worthy cuts.",
    department: "Production",
    status: "in-development",
    problem:
      "Finding clip-worthy moments means watching the full recording, marking timestamps and cutting each clip by hand, about five hours for a 30-minute video before anything is published.",
    before: [
      "Watch the full recording",
      "Note the moments",
      "Cut each clip",
      "Check each clip stands alone",
      "Export the set",
    ],
    solution:
      "Transcribe the video, then run layered LLM passes over the transcript to find segments that stand on their own, returning six to eight clips for an editor to review.",
    after: ["Upload video", "Transcribe audio", "Layered LLM selection", "6 to 8 clips returned", "Editor reviews & publishes"],
    workflow: ["Upload", "Transcribe", "LLM layers", "Clips", "Review"],
    stack: ["Audio transcription", "Layered LLM passes"],
    architecture: [
      { label: "Input", nodes: ["Long-form video"] },
      { label: "Engine", nodes: ["Transcription", "Layered LLM selection"] },
      { label: "Output", nodes: ["6 to 8 clips", "Editor review"] },
    ],
    impact: {
      hoursPerMonth: 12,
      hoursPerYear: 144,
      fte: 0.075,
      costPerMonth: 3060,
      calculation: "Projected: 6 hrs saved per video × 2 videos / month",
    },
  },
  {
    slug: "seo-page-optimisation",
    projectSlug: "seo-page-optimisation",
    name: "SEO Page Optimisation",
    short: "Which pages to optimise, and for which keywords.",
    department: "SEO",
    status: "in-development",
    problem:
      "Deciding which pages need optimisation and which keywords to target meant cross-referencing three data sources by hand, roughly a day of an executive's time per website, redone as rankings change.",
    before: [
      "Export Search Console query and page data",
      "Export Analytics traffic and engagement",
      "Pull search volumes from Keyword Planner",
      "Cross-reference by hand to find under-performers",
      "Choose keywords, build the sheet, send to copy team",
    ],
    solution:
      "Point the tool at a website: it fetches Analytics, Search Console and Keyword Planner data, ranks pages by optimisation opportunity and produces a sheet of pages and target keywords for the copy team.",
    after: ["Point the tool at a website", "Fetch three data sources", "Rank pages by opportunity", "Review & send to copy team"],
    workflow: ["Website", "Fetch data", "Rank pages", "Keyword sheet", "Review"],
    stack: ["Google Analytics API", "Search Console API", "Keyword Planner API"],
    architecture: [
      { label: "Sources", nodes: ["Analytics API", "Search Console API", "Keyword Planner API"] },
      { label: "Engine", nodes: ["Opportunity ranking"] },
      { label: "Output", nodes: ["Pages + target keywords sheet"] },
    ],
    impact: {
      hoursPerMonth: 8,
      hoursPerYear: 96,
      fte: 0.05,
      costPerMonth: 0,
      calculation: "Projected: 8 hrs saved per website review × 1 review / month",
    },
  },
];

export const liveAutomations = automations.filter((a) => a.status === "live");
export const projectedAutomations = automations.filter((a) => a.status === "in-development");

/** Documented totals for live tools (as published on the Automation Centre). */
export const impactTotals = {
  hoursPerMonth: 322,
  hoursPerYear: 3861,
  fte: 2.01,
  costPerMonth: 13,
  liveTools: liveAutomations.length,
  departments: [
    { name: "SEO", hours: 196, tools: 2 },
    { name: "Performance Marketing", hours: 101, tools: 1 },
    { name: "Creative", hours: 25, tools: 1 },
  ],
  projectedHoursPerMonth: 20,
  projectedFte: 0.13,
} as const;
