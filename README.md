# Alfahad Ansari — Portfolio

Personal portfolio: career journey, project case studies and the automation impact report.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui (Base UI) · Motion · GSAP + ScrollTrigger · Lenis · React Three Fiber.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all 53 pages prerender)
npm run lint
```

## Editing content

All content lives in `/data`. Components only render it, so you shouldn't need to edit them to update text.

| File | What it holds |
| --- | --- |
| `data/personal.ts` | Name, titles, intro, links, **email** (empty = hidden), nav |
| `data/experience.ts` | The three roles, copied from LinkedIn |
| `data/projects.ts` | Every project: client, internal, automation and personal |
| `data/automation.ts` | Automation case studies and impact figures (source: TSL Automation Centre) |
| `data/achievements.ts` | Journey milestones, achievement counters, process steps |
| `data/skills.ts` | Skills, split into `production` and `exploring` |

- **Hide a project** without deleting it by setting `published: false`.
- **Add a screenshot**: put `<slug>-desktop.webp` (1440×900) and `<slug>-mobile.webp` (390×844 @1.5–2x) in `public/work/`, then add `images: shot("<slug>")`.
- Every `todo:` field in `data/projects.ts` marks missing information. Search for `todo:` to find them all.

## Placeholders to fill in

- `personal.email`: contact email (hidden until set).
- `OmniOps`, `Wardrobe AI`, `Promenade`: present in `data/projects.ts` but unpublished, because no public information was found.
- `VideoAdapt`, `FaceSwapper`, `Performance Monthly Report Dashboard`: need workflow, stack and impact numbers.
- `Rhino`, `CSAT / DSAT`: behind a login; add features and a sanitised screenshot if you want them shown.
- `GP Petroleum`: the Netlify preview URL now shows a different brand; add the correct link.
- `Voot Clean`: confirm the scope.
- `data/skills.ts`: check which items belong under "production" and which under "exploring".

## Deploying

Deploy on Vercel as-is. The canonical URL comes from `VERCEL_PROJECT_PRODUCTION_URL` automatically; set `NEXT_PUBLIC_SITE_URL` once you have a custom domain. The sitemap, robots.txt, Open Graph image and JSON-LD all use it.

## Structure

```
app/            routes: /, /projects, /projects/[slug], /journey, plus SEO files
components/
  hero/         hero section, local clock
  three/        WebGL "system sphere" (lazy-loaded, pauses off-screen)
  sections/     home page sections
  projects/     featured gallery, library, frames
  case-studies/ reusable case-study template, architecture diagram, workflow
  automation/   impact dashboard, automation explorer
  journey/      scroll-driven timeline
  animations/   Reveal, SplitText, Counter, Magnetic
  layout/       providers, smooth scroll, cursor, footer
data/           all content
types/          content types
```

Animations respect `prefers-reduced-motion`. Lenis, the cursor, the pinned gallery and the 3D motion all switch off, and content is shown statically.
