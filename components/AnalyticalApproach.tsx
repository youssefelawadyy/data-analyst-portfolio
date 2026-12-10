import { analyticalStages } from "../content/approach";
import styles from "./AnalyticalApproach.module.css";

const poster = [
  [[6, 25], [12, 9], [18, 19], [20, 31], [27, 8], [31, 23], [35, 14]],
  [[9, 11], [19, 11], [29, 11], [9, 21], [19, 21], [29, 21], [19, 31]],
  [[9, 11], [13, 12], [10, 16], [26, 15], [30, 16], [26, 19], [17, 28], [21, 27]],
  [[9, 11], [13, 12], [10, 16], [26, 15], [30, 16], [26, 19], [17, 28], [21, 27]],
  [[7, 19], [12, 19], [17, 19], [22, 19], [27, 19], [22, 14], [27, 9], [22, 24], [27, 29]],
];

export function AnalyticalApproach() {
  return (
    <section id="approach" className={styles.section} aria-labelledby="approach-title">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>02 / MY ANALYTICAL APPROACH</p>
        <h2 id="approach-title">Beyond the Numbers.</h2>
        <p>Data analysis starts with curiosity, not a tool. I ask questions, explore the evidence, challenge assumptions, and turn patterns into insights that support better decisions.</p>
        <strong>Mindset First. Tools Second.</strong>
      </header>

      <div className={styles.story} data-approach-story>
        <figure className={styles.visual}>
          <figcaption className={styles.caption}>
            <h3>From Chaos to Clarity.</h3>
            <p>Conceptual illustration · illustrative data</p>
          </figcaption>
          <div className={styles.surface} data-experience="approach" data-scene="static" aria-hidden="true">
            <div className={styles.poster}>
              {poster.map((dots, index) => (
                <svg key={analyticalStages[index].phase} viewBox="0 0 40 40" focusable="false">
                  {index === 3 && <circle cx="28" cy="17" r="8" fill="var(--color-highlight)" />}
                  {dots.map(([x, y], dot) => <circle key={dot} cx={x} cy={y} r="1.65" fill={index === 3 && x > 23 ? "var(--color-insight-mark)" : "var(--color-muted)"} />)}
                </svg>
              ))}
            </div>
          </div>
          <ol className={styles.phases} aria-label="Visual progression">
            {analyticalStages.map(({ phase }, index) => <li key={phase} data-phase={index}>{phase}</li>)}
          </ol>
        </figure>

        <ol className={styles.stages} aria-label="Analytical stages">
          {analyticalStages.map((stage, index) => (
            <li key={stage.title} className={styles.stage} data-approach-stage={index}>
              <span className={styles.ordinal} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <p className={styles.example}><a href={`/projects/${stage.slug}`}>{stage.project} <span aria-hidden="true">↗</span></a><span>{stage.example}</span></p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
