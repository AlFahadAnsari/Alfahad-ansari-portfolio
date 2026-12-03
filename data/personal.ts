export const personal = {
  name: "Alfahad Ansari",
  firstName: "Alfahad",
  title: "Full Stack Developer",
  subtitle: "AI & Automation Engineer",
  location: "Mumbai, Maharashtra, India",
  github: "https://github.com/alfahadansari",
  linkedin: "https://www.linkedin.com/in/alfahad-ansari/",
  email: "alfahadansari378@gmail.com" as string,
  phone: "+91 75060 22336",
  /** digits only, for tel: and WhatsApp links */
  phoneIntl: "917506022336",
  /** TODO: link to your resume PDF (e.g. "/resume.pdf" in /public) to show the download button. */
  resume: "" as string,
  availability: "Open to full-time roles & freelance projects",
  /** My photo appears only in the first fold (3D intro + this avatar), nowhere else on the site. */
  photo: {
    avatar: "/me/alfahad-avatar.webp",
  },
  headline: "Building Digital Products. Engineering Intelligent Systems.",
  heroSupport:
    "From production applications to business automation, I turn complex ideas into practical digital solutions.",
  intro: [
    "I'm a Full Stack Developer who enjoys building digital products that solve real problems.",
    "I work across frontend, backend, databases, APIs, cloud infrastructure and automation systems. I enjoy understanding how businesses operate, identifying repetitive or inefficient processes, and turning those challenges into scalable digital solutions.",
    "From developing production web applications and e-commerce experiences to building internal products, AI-powered tools and business automation workflows, I focus on creating technology that delivers meaningful results.",
  ],
  positioning:
    "I don't just write code. I handle projects end to end: I understand the business, suggest ideas that make it work better, architect the solution, build it, deploy it on AWS or Vercel, automate the repetitive parts and keep improving it after launch.",
  pillars: [
    {
      id: "01",
      title: "Build",
      body: "Websites, applications, SaaS platforms, backend systems and e-commerce experiences.",
    },
    {
      id: "02",
      title: "Automate",
      body: "Business workflows, reporting systems, integrations and intelligent automation.",
    },
    {
      id: "03",
      title: "Innovate",
      body: "AI-powered products, LLM integrations, RAG, semantic search and intelligent workflows.",
    },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "Work", href: "/#work" },
  { label: "Automation", href: "/#automation" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Journey", href: "/journey" },
  { label: "Contact", href: "/#contact" },
] as const;
