import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "../../../components/CaseStudy";
import { SiteNavigation } from "../../../components/SiteNavigation";
import { projects } from "../../../content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function findProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await findProject(params);
  return { title: `${project.title} | Youssef Ahmed`, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const project = await findProject(params);
  return (
    <>
      <SiteNavigation fromProject />
      <main id="main-content" tabIndex={-1}><CaseStudy project={project} /></main>
    </>
  );
}
