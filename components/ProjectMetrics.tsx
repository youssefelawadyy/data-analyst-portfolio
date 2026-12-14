import type { Project } from "../content/projects";
import styles from "./ProjectMetrics.module.css";

export function ProjectMetrics({ metrics }: { metrics: Project["metrics"] }) {
  if (!metrics?.length) return null;
  return (
    <dl className={styles.metrics}>
      {metrics.map(([value, scope]) => (
        <div key={scope} className={styles.item}>
          <dt>{scope}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
