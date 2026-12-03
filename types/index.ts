/**
 * Shared content types. Every piece of content on the site is data-driven
 * from /data — edit those files, not the components, to update the portfolio.
 */

export type ProjectGroup = "client" | "internal" | "automation" | "personal";

export type ProjectCategory =
  | "client-websites"
  | "ecommerce"
  | "internal-products"
  | "business-automation"
  | "ai-tools"
  | "personal"
  | "saas-web-apps";

export type ProjectScope =
  | "Development"
  | "Maintenance"
  | "Revamp"
  | "Automation"
  | "Product";

export type ProjectStatus =
  | "live"
  | "in-development"
  | "internal"
  | "restricted"
  | "archived"
  | "private";

export interface ProjectImage {
  /** Desktop screenshot (1440×900), path inside /public */
  desktop?: string;
  /** Mobile screenshot (390×844 @2x), path inside /public */
  mobile?: string;
}

export interface ArchitectureColumn {
  label: string;
  nodes: string[];
}

export interface ProjectCaseStudy {
  problem?: string;
  objective?: string;
  contribution?: string[];
  before?: string[];
  after?: string[];
  features?: string[];
  frontend?: string[];
  backend?: string[];
  database?: string[];
  integrations?: string[];
  challenges?: string[];
  decisions?: string[];
  solution?: string;
  results?: string[];
  architecture?: ArchitectureColumn[];
}

export interface Metric {
  value: string;
  label: string;
}

/** Inputs → core → outputs, drawn as a chip diagram on cards. */
export interface SystemMap {
  inputs: string[];
  core: string;
  outputs: string[];
}

export interface Project {
  slug: string;
  name: string;
  /** Short line shown on cards */
  tagline: string;
  /** One or two sentences, verified from the live site / docs */
  summary: string;
  group: ProjectGroup;
  categories: ProjectCategory[];
  scope: ProjectScope[];
  status: ProjectStatus;
  industry?: string;
  platform?: string[];
  stack?: string[];
  url?: string;
  /** Staging / preview build */
  previewUrl?: string;
  repo?: string;
  year?: string;
  images?: ProjectImage;
  featured?: boolean;
  /** 2–3 headline numbers shown on cards (only verified figures) */
  metrics?: Metric[];
  /** Short bullets for the selected-work cards */
  highlights?: string[];
  system?: SystemMap;
  /** Category line on cards, e.g. "Shopify store" */
  kind?: string;
  /** Links to an automation entry in data/automation.ts */
  automationSlug?: string;
  caseStudy?: ProjectCaseStudy;
  /** Set false to keep a project in the data file without rendering it */
  published: boolean;
  /** Free-text editor note shown nowhere — reminder of what's missing */
  todo?: string;
}

export interface AutomationImpact {
  hoursPerMonth: number;
  hoursPerYear: number;
  fte: number;
  costPerMonth: number;
  /** Human-readable calculation, e.g. "26 hrs × 6 reports" */
  calculation: string;
}

export interface Automation {
  slug: string;
  /** Matches a Project slug so the case study opens the same page */
  projectSlug: string;
  name: string;
  short: string;
  department: string;
  status: "live" | "in-development";
  url?: string;
  problem: string;
  before: string[];
  solution: string;
  after: string[];
  workflow: string[];
  stack: string[];
  architecture: ArchitectureColumn[];
  impact: AutomationImpact;
  notes?: string[];
}

export interface ExperienceRole {
  id: string;
  chapter: string;
  company: string;
  role: string;
  type: string;
  start: string;
  end: string;
  duration: string;
  location: string;
  summary: string;
  /** Plain-language version for non-technical clients: what I did for the business */
  plain: string;
  points: string[];
  stack: string[];
  metrics?: Metric[];
}

export interface Milestone {
  year: string;
  /** One or two words for the chapter rail */
  short: string;
  title: string;
  detail: string;
  /** Experience id from data/experience.ts, shows a role card */
  role?: string;
  /** Early GitHub repositories (chapter one) */
  repos?: string[];
  /** Verified = backed by LinkedIn / GitHub / docs dates */
  verified: boolean;
  projects?: string[];
  tags?: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  production: string[];
  exploring: string[];
}

export interface ProcessStep {
  id: string;
  title: string;
  /** shown in brackets after the title, e.g. Design (Wireframe) */
  tag?: string;
  description: string;
  outputs: string[];
  /** Gantt bar on a 0–14 relative timeline (sized per project, not real weeks) */
  bar: [number, number];
  /** Milestone diamond: position on the timeline and its label */
  milestone: { at: number; label: string };
  /** Ongoing phase drawn as a repeating, hatched bar */
  recurring?: boolean;
}
