import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProject, groupLabels } from "@/data/projects";
import { automations } from "@/data/automation";
import { ProjectCaseStudy } from "@/components/case-studies/ProjectCaseStudy";
import { JsonLd } from "@/components/layout/JsonLd";
import { personal } from "@/data/personal";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name} | ${groupLabels[p.group]}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      type: "article",
      title,
      description: p.summary,
      url: `/projects/${p.slug}`,
      ...(p.images?.desktop ? { images: [{ url: p.images.desktop, width: 1440, height: 900, alt: `${p.name} screenshot` }] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const automation = project.automationSlug ? automations.find((a) => a.slug === project.automationSlug) : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.name,
          description: project.summary,
          url: `${SITE_URL}/projects/${project.slug}`,
          creator: { "@type": "Person", name: personal.name },
          ...(project.url ? { sameAs: project.url } : {}),
          ...(project.images?.desktop ? { image: `${SITE_URL}${project.images.desktop}` } : {}),
          keywords: [...(project.platform ?? []), ...(project.stack ?? [])].join(", ") || undefined,
        }}
      />
      <ProjectCaseStudy
        project={project}
        automation={automation}
        prev={projects[index - 1]}
        next={projects[index + 1]}
      />
    </>
  );
}
