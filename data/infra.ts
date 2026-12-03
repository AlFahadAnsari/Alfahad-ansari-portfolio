/**
 * Cloud & infrastructure: how I take code to production.
 * Columns read left to right as the path a release takes.
 */
export interface InfraNode {
  label: string;
  detail: string;
}

export interface InfraColumn {
  id: string;
  title: string;
  icon: "code" | "pipeline" | "edge" | "compute" | "data" | "ops";
  nodes: InfraNode[];
}

export const infraColumns: InfraColumn[] = [
  { id: "code", title: "Code", icon: "code", nodes: [{ label: "GitHub", detail: "Branches, PRs, reviews" }] },
  {
    id: "ci",
    title: "CI / CD",
    icon: "pipeline",
    nodes: [
      { label: "GitHub Actions", detail: "Lint, build, deploy on push" },
      { label: "Env & secrets", detail: "Per environment config" },
    ],
  },
  {
    id: "edge",
    title: "Edge",
    icon: "edge",
    nodes: [
      { label: "Domains & DNS", detail: "Cloudflare / registrar" },
      { label: "SSL", detail: "HTTPS everywhere, auto renew" },
    ],
  },
  {
    id: "compute",
    title: "Compute",
    icon: "compute",
    nodes: [
      { label: "AWS EC2", detail: "Node / Express APIs" },
      { label: "Nginx + PM2", detail: "Reverse proxy, zero downtime reloads" },
      { label: "Vercel / Netlify", detail: "Next.js and static sites" },
    ],
  },
  {
    id: "data",
    title: "Data",
    icon: "data",
    nodes: [
      { label: "MySQL · PostgreSQL · MongoDB", detail: "Prisma migrations" },
      { label: "AWS S3", detail: "Uploads, assets, backups" },
    ],
  },
  {
    id: "ops",
    title: "Ops",
    icon: "ops",
    nodes: [
      { label: "Cron jobs", detail: "Reports, reminders, syncs" },
      { label: "Email", detail: "Transactional (Resend)" },
      { label: "Logs & uptime", detail: "Watch, alert, fix" },
    ],
  },
];

/** A deploy, as it scrolls past in the terminal. */
export const deployScript: { kind: "cmd" | "ok" | "info"; text: string }[] = [
  { kind: "cmd", text: "git push origin main" },
  { kind: "info", text: "→ GitHub Actions: install · lint · build" },
  { kind: "ok", text: "build passed in 1m 42s" },
  { kind: "cmd", text: "ssh deploy@ec2 'cd app && git pull && npm ci'" },
  { kind: "cmd", text: "npx prisma migrate deploy" },
  { kind: "ok", text: "database up to date" },
  { kind: "cmd", text: "pm2 reload app --update-env" },
  { kind: "ok", text: "reloaded with zero downtime" },
  { kind: "cmd", text: "sudo nginx -t && sudo systemctl reload nginx" },
  { kind: "ok", text: "SSL valid · HTTPS enforced" },
  { kind: "ok", text: "live in production" },
];

export const infraChecklist = [
  "Servers on AWS EC2, configured from scratch",
  "Nginx reverse proxy, domains, DNS and SSL",
  "PM2 process management with zero downtime reloads",
  "GitHub Actions CI/CD pipelines",
  "AWS S3 for uploads, assets and backups",
  "Vercel and Netlify deploys for Next.js and static sites",
  "Scheduled jobs, transactional email and monitoring",
  "Environments, secrets and handover docs",
];
