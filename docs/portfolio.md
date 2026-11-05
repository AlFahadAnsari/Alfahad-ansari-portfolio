# Portfolio — Projects & Automation Work

Client websites, in-house products and internal automation tools built and maintained at **[The Starter Labs (TSL)](https://thestarterlabs.com/)**.

**At a glance**

| | |
|---|---|
| Client projects | 21 |
| In-house products & automation tools | 13 |
| Team hours saved by live automation tools | **322 hrs/month · 3,861 hrs/year** |
| Capacity freed | **2.01 FTE** (at 160 hrs per FTE-month) |
| Running cost of live automation tools | **₹13/month** |

---

## 1. Client Websites

### Development + Maintenance

Built from scratch and still maintained.

| Brand | Website | Scope |
|---|---|---|
| Bombased | [bombased.com](https://bombased.com/) | Development + Maintenance |
| Ankita Jagtiani | [ankitajagtiani.com](https://ankitajagtiani.com/) | Development + Maintenance |
| Ankita Jagtiani Courses (WordPress) | [courses.ankitajagtiani.com](https://courses.ankitajagtiani.com/) | Development + Maintenance |
| The Starter Labs (TSL) | [thestarterlabs.com](https://thestarterlabs.com/) | Development + Maintenance |
| Vytals D2C (Spunge) | [spunge.com](https://spunge.com/) | Development + Maintenance |
| BHOR | [bhor.com](https://bhor.com/) | Development + Maintenance |

### Development

| Brand | Website | Scope |
|---|---|---|
| Milo Jewels | [milojewels.com](https://milojewels.com/) | Development |
| Aurus Legal | [auruslegal.com](https://auruslegal.com/) | Development |
| Align Mental Health | [alignmentalhealth.in](https://www.alignmentalhealth.in/) | Development |
| Flying Fox Energy | [flyingfoxenergy.com](https://www.flyingfoxenergy.com/) | Development |
| Cincinnus | [cincinnus.in](https://cincinnus.in/) | Development |
| Voot Clean | [vootclean.com](https://www.vootclean.com/) | Development |

### Revamp

| Brand | Website | Scope |
|---|---|---|
| Von Diamonds | [vondiamonds.com](https://vondiamonds.com/) | Revamp + Maintenance |
| Asta Technologies | [astatechnologies.co.in](http://astatechnologies.co.in/) | Revamp |
| GP Petroleum | [Preview](https://resonant-stardust-cf694a.netlify.app/) | Revamp |
| Bepanthen | Live: [bepanthen.co.in](https://www.bepanthen.co.in/) · New build: [Shopify preview](https://0g1y9i-ya.myshopify.com/) | Revamp (in development) |

### Maintenance

| Brand | Website | Scope |
|---|---|---|
| Anemos | [anemos.in](https://anemos.in/) | Maintenance |
| Bils | [bils.co.in](https://bils.co.in/) | Maintenance |
| Magari | [magari.in](https://magari.in/) | Maintenance |
| Locobuzz | [locobuzz.com](https://locobuzz.com/) | Maintenance |

### Client Automation

| Brand | Link | Scope |
|---|---|---|
| Magari Dashboard | [magari-dashbaord.vercel.app](https://magari-dashbaord.vercel.app/) | Automation dashboard for client |

---

## 2. In-house Products

| Product | Link | What it is |
|---|---|---|
| Rhino | [rhino.thezoo.in](https://rhino.thezoo.in/) | In-house ERP |
| CSAT / DSAT | [csat.thezoo.in](https://csat.thezoo.in/) | Client satisfaction tracking tool |
| TSL Automation Centre | [tsl-automation-centre.vercel.app](https://tsl-automation-centre.vercel.app/) | Directory and impact tracker for all internal tools |

---

## 3. In-house Automation Tools

| Tool | Team | Status | Link |
|---|---|---|---|
| SEO Reporting Automation | SEO | Live | [Open](https://monthly-report-seo.vercel.app/) |
| SEO Daily Tracker Automation | SEO | Live | [Open](https://monthly-report-seo.vercel.app/daily) |
| Performance Daily Reporting (PM Daily Report Sheet) | Performance Marketing | Live | [Open](https://perfomance-daily-tracker.vercel.app) |
| AI Image Adapt | Creative | Live | [Open](https://ai-image-adaption.vercel.app/) |
| SEO Audit / Re-optimisation (SEO Page Optimisation) | SEO | In development | — |
| ClipThat | Production | In development | — |
| AI Blog Publisher | SEO / Content | Internal | — |
| VideoAdapt | Creative | Internal | — |
| FaceSwapper | Creative | Internal | — |
| Performance Monthly Report Dashboard | Performance Marketing | Internal | — |

---

## 4. Automation Case Studies: Time Saved

Figures come from the [TSL Automation Centre](https://tsl-automation-centre.vercel.app/). FTE means capacity freed, not headcount cut (1 FTE = 160 hrs/month).

### Impact summary (live tools)

| Tool | Hours saved / month | Hours saved / year | FTE freed | Cost / month |
|---|---:|---:|---:|---:|
| SEO Reporting Automation | 156 | 1,872 | 0.98 | ₹0 |
| PM Daily Report Sheet Automation | 101 | 1,212 | 0.63 | ₹0 |
| SEO Daily Tracker Automation | 40 | 476 | 0.25 | ₹0 |
| AI Image Adapt | 25 | 300 | 0.16 | ₹13 |
| **Total** | **322** | **3,861** | **2.01** | **₹13** |

**By department:** SEO 196 hrs/month · Performance Marketing 101 hrs/month · Creative 25 hrs/month

**In development (projected, not in the totals above):** ClipThat 12 hrs/month, SEO Page Optimisation 8 hrs/month. That is another 20 hrs/month (0.13 FTE) once they ship.

---

### 4.1 SEO Reporting Automation: 156 hrs/month saved

**Problem:** Monthly client reporting took three to four days of every SEO executive's month, and it landed on every brand at the same time.

**Before:** Export Search Console query and page data by hand → export Analytics sessions, users and conversions → paste into each brand's sheet → re-check ranges → format, write commentary, send.

**After:** A scheduled job runs on the first working day of the month, pulls Search Console and Analytics data, and writes it into the existing brand sheets. The executive only reviews the data, writes commentary and sends.

**Impact:** 26 hrs saved per report × 6 reports/month = **156 hrs/month · 1,872 hrs/year · 0.98 FTE**. Cost: ₹0. The output uses the existing sheet layout, so nothing downstream had to change.

**Stack:** Google Search Console API, Google Analytics API, scheduled job, Vercel.

---

### 4.2 PM Daily Report Sheet Automation: 101 hrs/month saved

**Problem:** Each brand's monthly report sheet was filled by hand from Google Ads and Meta, day by day and platform by platform. It took a morning per brand, and the tabs often disagreed with each other, including the sheet the client sees.

**Before:** Ten manual steps across Google Ads, Meta Ads Manager and three workbook tabs (Daily Tracker, Weekly Report, KPI Tracker), retyping the same figures and correcting them by hand.

**After:** Sign in → pick brand and month → **Fetch metrics** → review → add observations → download as PDF or .xlsx. Each metric is defined once, so ratios match across every table and tab.

**Impact:** 20 min saved per daily report × ~303 reports/month = **101 hrs/month · 1,212 hrs/year · 0.63 FTE**. Covers 14 brand sheets per day. Cost: ₹0.

**Stack:** Google Ads API, Meta Marketing API, per-brand layout config, PDF/.xlsx export, Vercel.

---

### 4.3 SEO Daily Tracker Automation: 40 hrs/month saved

**Problem:** The daily SEO tracker for 22 brands and markets was filled by hand, about two hours a day. Definitions varied, numbers were sometimes typed into the wrong row or month, and Search Console revisions were missed.

**Before:** For each of the 22 brands: find the row → open GA4 and Search Console → set dates and filters → type four numbers. Build every new month's layout and the weekly AI-platform tables by hand.

**After:** A job runs at **8 pm every evening** and fills yesterday's numbers for all 22 brands and markets. It creates each new month's tab, fills the weekly AI-platform tables, and re-fetches past weeks (8th, 15th, 22nd) and the previous month (4th) to pick up revised Search Console data. Every run is logged.

**Impact:** 5 min saved per entry × ~476 entries/month = **40 hrs/month · 476 hrs/year · 0.25 FTE**. Cost: ₹0. This leaves out the weekly AI-table work (about 16 hrs/month more), month-layout building and error fixing, so the real saving is higher.

**Stack:** GA4 API, Search Console API, Google Sheets, Vercel.

---

### 4.4 AI Image Adapt: 25 hrs/month saved

**Problem:** Every campaign creative had to be re-laid out by hand for each placement and size. That time never went into the creative itself.

**Before:** Receive the master → open the working file → resize by hand → reposition subject, logo and copy → export and name each variant → check against the placement spec.

**After:** Upload the master → select the placement set → review the generated adaptations → export. The tool finds the focal point and layout and produces every size automatically, so the designer reviews a finished set instead of building it.

**Impact:** 30 min saved per image × 50 images/month = **25 hrs/month · 300 hrs/year · 0.16 FTE**. Cost: ₹0.26 per image (₹13/month).

**Stack:** AI/LLM image pipeline, Vercel.

---

### 4.5 ClipThat (in development): 12 hrs/month projected

**Problem:** Finding clip-worthy moments means watching the whole recording, marking timestamps and cutting by hand. A 30-minute video takes about five hours before anything is published.

**After:** Upload video → transcribe → layered LLM passes pick out the best segments → returns 6–8 clips → the editor reviews and publishes.

**Projected impact:** 6 hrs saved per video × 2 videos/month = **12 hrs/month · 144 hrs/year · 0.075 FTE**.

---

### 4.6 SEO Page Optimisation / Audit (in development): 8 hrs/month projected

**Problem:** Choosing which pages to optimise, and for which keywords, meant cross-referencing three data sources by hand. It took about a day per website and had to be redone as rankings changed.

**After:** Point the tool at a website → it pulls Analytics, Search Console and Keyword Planner data → ranks pages by optimisation opportunity → outputs a sheet of pages and target keywords for the copy team.

**Projected impact:** 8 hrs saved per website review × 1 review/month = **8 hrs/month · 96 hrs/year · 0.05 FTE**.

**Stack:** Google Analytics API, Search Console API, Google Ads Keyword Planner API.
