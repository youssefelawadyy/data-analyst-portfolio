import { about } from "../content/profile";
import styles from "./AboutMe.module.css";

export function AboutMe() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <header className={styles.header}>
        <p>03 / ABOUT ME</p>
        <h2 id="about-title">{about.heading}</h2>
      </header>
      <div className={styles.layout}>
        <div className={styles.narrative}>
          {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className={styles.feature}>
          <blockquote>{about.statement}</blockquote>
          <ul aria-label="Core motivations">
            {about.motivations.map((motivation) => <li key={motivation}>{motivation}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
