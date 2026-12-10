import styles from "./HeroParticles.module.css";

export function HeroParticles() {
  return (
    <div data-experience="hero" data-scene="static" className={styles.host} aria-hidden="true">
      <div className={styles.fallback} />
    </div>
  );
}
