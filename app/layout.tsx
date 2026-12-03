import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Cursor } from "@/components/layout/Cursor";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { JsonLd } from "@/components/layout/JsonLd";
import { Spotlight } from "@/components/layout/Spotlight";
import { personal } from "@/data/personal";
import { experience } from "@/data/experience";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const description =
  "Alfahad Ansari is a Full Stack Developer and AI & Automation Engineer in Mumbai. React, Next.js and Node.js products, e-commerce builds, and business automation that saves 322 team hours every month.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Alfahad Ansari | Full Stack Developer & AI Automation Engineer",
    template: "%s | Alfahad Ansari",
  },
  description,
  applicationName: "Alfahad Ansari",
  authors: [{ name: personal.name, url: personal.linkedin }],
  creator: personal.name,
  keywords: [
    "Alfahad Ansari",
    "Alfahad Ansari Full Stack Developer",
    "Full Stack Developer Mumbai",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "AI Automation Developer",
    "SaaS Developer",
    "Web Application Developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Alfahad Ansari",
    title: "Alfahad Ansari | Full Stack Developer & AI Automation Engineer",
    description,
    firstName: "Alfahad",
    lastName: "Ansari",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alfahad Ansari | Full Stack Developer & AI Automation Engineer",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: `${personal.title} · ${personal.subtitle}`,
  url: SITE_URL,
  image: `${SITE_URL}${personal.photo.avatar}`,
  sameAs: [personal.github, personal.linkedin],
  email: `mailto:${personal.email}`,
  telephone: `+${personal.phoneIntl}`,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: experience[0].company, url: "https://thestarterlabs.com/" },
  knowsAbout: ["React", "Next.js", "Node.js", "Express.js", "PostgreSQL", "MongoDB", "Prisma", "Business automation", "LLM integrations"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-svh">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[200] -translate-y-20 rounded-full bg-signal px-4 py-2 text-sm font-medium text-signal-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <JsonLd data={personSchema} />
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingContact />
          <Cursor />
          <Spotlight />
        </Providers>
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
