import type { Project } from "../content/projects";
import { DashboardPreview } from "./DashboardPreview";
import { ProjectMetrics } from "./ProjectMetrics";
import styles from "./CaseStudy.module.css";

const sections = {
  "summary": "Executive Summary",
  "problem": "Business Problem",
  "questions": "Analytical Questions",
  "data": "Understanding the Data",
  "validation": "Data Preparation and Validation",
  "method": "Analysis and Methodology",
  "dashboard": "Dashboard and Visualization",
  "insights": "Key Insights",
  "recommendations": "Business Recommendations",
  "limitations": "Limitations and Learnings",
  "repository": "GitHub Repository"
} as const;

function CaseSection({ id, children }: { id: keyof typeof sections; children: React.ReactNode }) {
  return <section id={id} aria-labelledby={`${id}-heading`}><h2 id={`${id}-heading`}>{sections[id]}</h2>{children}</section>;
}

function List({ items }: { items: string[] }) {
  return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function FindingsFigure({ figure }: { figure: Project["figure"] }) {
  return (
    <figure className={styles.findings}>
      <figcaption><strong>{figure.title}</strong><span>{figure.scope}. Source-derived comparison.</span></figcaption>
      <ul>
        {figure.rows.map((row) => (
          <li key={row.label}>
            <span>{row.label}</span><strong>{row.display}</strong>
            <span className={styles.track} aria-hidden="true"><span style={{ width: `${row.value / figure.max * 100}%` }} /></span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function CaseStudy({ project }: { project: Project }) {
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
            <ol>{Object.entries(sections).map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
          </nav>
        </details>
        <CaseSection id="summary"><p>{project.summary}</p><p className={styles.note}>Educational portfolio project. The owner manually tested the report. Subsequent validation is identified below.</p><div className={styles.contribution}><strong>Project contribution</strong><p>{project.contribution}</p></div></CaseSection>
        <CaseSection id="problem"><p>{project.problem}</p></CaseSection>
        <CaseSection id="questions"><List items={project.questions} /></CaseSection>
        <CaseSection id="data"><p>{project.dataset}</p><p className={styles.note}>{project.source}</p></CaseSection>
        <CaseSection id="validation"><p>{project.validation}</p></CaseSection>
        <CaseSection id="method"><p>{project.methodology}</p></CaseSection>
        <CaseSection id="dashboard"><p>{project.dashboard}</p><DashboardPreview image={project.dashboardImage} /></CaseSection>
        <CaseSection id="insights"><FindingsFigure figure={project.figure} /><List items={project.insights} /></CaseSection>
        <CaseSection id="recommendations"><p className={styles.note}>Proposed actions based on the analysis.</p><List items={project.recommendations} /></CaseSection>
        <CaseSection id="limitations"><p>{project.limitations}</p></CaseSection>
        <CaseSection id="repository"><p>Explore the published project documentation, validation notes, and case study.</p><a className={styles.repo} href={project.github}>View GitHub Repository <span aria-hidden="true">↗</span></a></CaseSection>
      </div>
    </article>
  );
}
