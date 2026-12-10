import { toolkit } from "../content/toolkit";
import { ToolkitCarousel } from "./ToolkitCarousel";
import styles from "./AnalyticalToolkit.module.css";

export function AnalyticalToolkit() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="toolkit-title">
      <header className={styles.header}>
        <h2 id="toolkit-title">Tools That Power My Thinking.</h2>
        <div>The right tools for the right questions.</div>
      </header>
      <ToolkitCarousel>
        {toolkit.map((tool) => (
          <li key={tool.name} className={styles.mark}>
            <img src={tool.logo.src} alt={tool.name} width={tool.logo.width} height={tool.logo.height} loading="lazy" />
          </li>
        ))}
      </ToolkitCarousel>
      <p className={styles.attribution}>Python and the Python logo are trademarks of the Python Software Foundation.</p>
    </section>
  );
}
