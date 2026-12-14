import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "../../../components/CaseStudy";
import { SiteNavigation } from "../../../components/SiteNavigation";
import { projects } from "../../../content/projects";
import { siteTitle } from "../../../content/site";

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
  const title = `${project.title} | Youssef Ahmed`;
  const path = `/projects/${project.slug}`;
  const image = project.coverImage ?? project.dashboardImage ?? project.gallery?.[0];
  return {
    title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: siteTitle,
      title,
      description: project.summary,
      url: path,
      images: image
        ? [{ url: image.src, alt: image.alt, width: image.width, height: image.height }]
        : [{ url: "/approved/hero-portrait-900.webp", width: 900, height: 1125, alt: "Youssef Ahmed" }],
    },
  };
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
