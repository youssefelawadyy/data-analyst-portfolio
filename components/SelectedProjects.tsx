import { projects } from "../content/projects";
import type { Project } from "../content/projects";
import { DashboardPreview } from "./DashboardPreview";
import { ProjectMetrics } from "./ProjectMetrics";
import styles from "./SelectedProjects.module.css";

function ProjectStory({ project }: { project: Project }) {
  return (
    <article className={styles.story} aria-labelledby={project.slug}>
      <div className={styles.copy}>
        <p className={styles.category}>{project.category} <span aria-hidden="true">/</span> {project.tool}</p>
        <h3 id={project.slug}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>
        <ul className={styles.skills} aria-label="Capabilities">
          {project.skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
        <div className={styles.actions}>
          <a href={`/projects/${project.slug}`} aria-label={`View Case Study: ${project.title}`}>View Case Study <span aria-hidden="true">↗</span></a>
          <a href={project.github} aria-label={`GitHub: ${project.title}`}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className={styles.evidence}>
        <DashboardPreview image={project.dashboardImage} />
        <ProjectMetrics metrics={project.metrics} />
      </div>
    </article>
  );
}

export function SelectedProjects() {
  return (
    <section id="projects" className={styles.section} aria-labelledby="selected-work-title">
      <div className={styles.heading}>
        <p>01 / SELECTED WORK</p>
        <h2 id="selected-work-title">From Data to Decisions.</h2>
        <div>Exploring business problems, uncovering patterns, and turning data into meaningful insights.</div>
      </div>
      <div className={styles.stories}>
        {projects.map((project) => <ProjectStory project={project} key={project.slug} />)}
      </div>
    </section>
  );
}
