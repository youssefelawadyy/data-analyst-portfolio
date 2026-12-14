import type { ReactNode } from "react";
import type { Project } from "../content/projects";
import { DashboardPreview } from "./DashboardPreview";
import { FindingsFigure } from "./FindingsFigure";
import { ProjectMetrics } from "./ProjectMetrics";
import styles from "./CaseStudy.module.css";

function List({ items }: { items?: string[] }) {
  return items?.length ? <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul> : null;
}

export function CaseStudy({ project }: { project: Project }) {
  const gallery = [project.coverImage, project.dashboardImage, ...(project.gallery ?? [])]
    .filter((image) => image !== undefined)
    .filter((image, index, images) => images.findIndex(({ src }) => src === image.src) === index);
  const sections: { id: string; title: string; content: ReactNode }[] = [
    { id: "summary", title: "Executive Summary", content: <>
      <p>{project.summary}</p>
      {project.summaryNote && <p className={styles.note}>{project.summaryNote}</p>}
      {project.contribution && <div className={styles.contribution}><strong>Project contribution</strong><p>{project.contribution}</p></div>}
    </> },
    { id: "problem", title: "Business Problem", content: project.problem && <p>{project.problem}</p> },
    { id: "questions", title: "Analytical Questions", content: !!project.questions?.length && <List items={project.questions} /> },
    { id: "data", title: "Understanding the Data", content: (project.dataset || project.source) && <>
      {project.dataset && <p>{project.dataset}</p>}
      {project.source && <p className={styles.note}>{project.source}</p>}
    </> },
    { id: "validation", title: "Data Preparation and Validation", content: project.validation && <p>{project.validation}</p> },
    { id: "method", title: "Analysis and Methodology", content: (project.methodology || !!project.skills?.length) && <>
      {project.methodology && <p>{project.methodology}</p>}
      {!!project.skills?.length && <p className={styles.note}><strong>Skills demonstrated</strong> · {project.skills.join(" · ")}</p>}
    </> },
    { id: "dashboard", title: project.dashboard || project.dashboardImage ? "Dashboard and Visualization" : "Project Visualizations",
      content: (project.dashboard || project.visualization || gallery.length > 0) && <>
        {(project.dashboard || project.visualization) && <p>{project.dashboard ?? project.visualization}</p>}
        {gallery.map((image) => <DashboardPreview key={image.src} image={image} dashboard={image === project.dashboardImage} />)}
      </> },
    { id: "insights", title: "Key Insights", content: (project.figure || !!project.insights?.length) && <>
      {project.figure && <FindingsFigure figure={project.figure} />}
      <List items={project.insights} />
    </> },
    { id: "recommendations", title: "Business Recommendations", content: !!project.recommendations?.length && <>
      <p className={styles.note}>Proposed actions based on the analysis.</p><List items={project.recommendations} />
    </> },
    { id: "limitations", title: "Limitations and Learnings", content: project.limitations && <p>{project.limitations}</p> },
    { id: "repository", title: "GitHub Repository", content: <>
      {project.dashboard && <p>Explore the published project documentation, validation notes, and case study.</p>}
      <a className={styles.repo} href={project.github}>View GitHub Repository <span aria-hidden="true">↗</span></a>
      {!!project.resources?.length && <ul>{project.resources.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>}
    </> },
  ];
  const visibleSections = sections.filter(({ content }) => Boolean(content));

  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <a className={styles.back} href="/#projects">← Selected Projects</a>
        <p className={styles.kicker}>{project.category} <span aria-hidden="true">/</span> {project.tool}</p>
        <h1>{project.title}</h1>
        <a className={styles.earlyRepo} href={project.github}>View on GitHub <span aria-hidden="true">↗</span></a>
        <ProjectMetrics metrics={project.metrics} />
      </header>
      <div className={styles.body}>
        <details className={styles.contents}>
          <summary>Table of contents</summary>
          <nav aria-label="Case study contents">
            <ol>{visibleSections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
          </nav>
        </details>
        {visibleSections.map(({ id, title, content }) => (
          <section key={id} id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>{title}</h2>
            {content}
          </section>
        ))}
      </div>
    </article>
  );
}
