import type { ProjectFigure } from "../content/projects";
import styles from "./CaseStudy.module.css";

export function FindingsFigure({ figure }: { figure: ProjectFigure }) {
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
