import { profile } from "../content/profile";
import { HeroParticles } from "./experiences/HeroParticles";
import styles from "./EditorialHero.module.css";

export function EditorialHero() {
  const [firstName, lastName] = profile.name.split(" ");
  return (
    <section id="home" aria-labelledby="hero-name" className={styles.hero}>
      <div className={styles.stage}>
        <div className={styles.particles} aria-hidden="true"><HeroParticles /></div>
        <div className={styles.halo} aria-hidden="true" />
        <h1 id="hero-name" className={styles.name}><span>{firstName}</span>{" "}<span>{lastName}</span></h1>
        <div className={styles.portrait}>
          <picture>
            <source media="(max-width: 700px)" srcSet="/approved/portrait-480.webp 1x, /approved/portrait-900.webp 2x" />
            <img src="/approved/portrait-900.webp" width="900" height="1125" alt="Youssef Ahmed" fetchPriority="high" />
          </picture>
        </div>
        <div className={styles.identity}>
          <p className={styles.role}><span aria-hidden="true" />{profile.role}</p>
          <p className={styles.tagline}>{profile.tagline}</p>
        </div>
        <div className={styles.introduction}>
          <p>{profile.introduction}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#projects">Explore My Work <span aria-hidden="true">↘</span></a>
            <a className={styles.secondary} href={profile.resumeUrl}>View Resume</a>
          </div>
        </div>
      </div>
    </section>
  );
}
