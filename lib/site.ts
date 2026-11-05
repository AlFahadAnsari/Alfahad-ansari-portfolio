/**
 * Canonical site URL used for metadata, sitemap and structured data.
 * Set NEXT_PUBLIC_SITE_URL once you have a domain. On Vercel the production
 * URL is picked up automatically.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
