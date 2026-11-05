import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectLibrary } from "@/components/projects/ProjectLibrary";
import { SectionHeading, accent } from "@/components/sections/SectionHeading";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project by Alfahad Ansari: client websites, Shopify and WordPress e-commerce, internal products, business automation, AI tools and personal builds.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const groups = {
    client: projects.filter((p) => p.group === "client").length,
    internal: projects.filter((p) => p.group === "internal").length,
    automation: projects.filter((p) => p.group === "automation").length,
    personal: projects.filter((p) => p.group === "personal").length,
  };

  return (
    <div className="container-x pt-32 pb-28 md:pt-44 md:pb-40">
      <SectionHeading
        index="00"
        label="Project Library"
        title={["All the", accent("work.")]}
        intro={`${groups.client} client projects, ${groups.internal} internal products and ${groups.automation} automation tools${groups.personal ? ` plus ${groups.personal} personal builds` : ""}. Filter by category, open any project for its case study.`}
      />
      <ProjectLibrary items={projects} />
    </div>
  );
}
