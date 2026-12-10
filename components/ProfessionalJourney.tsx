import { journey } from "../content/journey";
import styles from "./ProfessionalJourney.module.css";

export function ProfessionalJourney() {
  return (
    <section id="journey" className={styles.section} aria-labelledby="journey-title">
      <header className={styles.header}>
        <p>05 / PROFESSIONAL JOURNEY</p>
        <h2 id="journey-title">Always Learning. Always Growing.</h2>
        <div>A journey shaped by business, finance, technology, and curiosity.</div>
      </header>
      <ol className={styles.timeline}>
        {journey.map((milestone) => (
          <li key={milestone.title}>
            <div className={styles.when}><span>{milestone.period}</span><span>{milestone.kind}</span></div>
            <div className={styles.context}>
              <p className={styles.organization}>{milestone.organization}</p>
              <h3>{milestone.href ? <a href={milestone.href}>{milestone.title} <span aria-hidden="true">↗</span></a> : milestone.title}</h3>
              <p>{milestone.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
