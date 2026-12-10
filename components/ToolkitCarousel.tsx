import type { ReactNode } from "react";
import styles from "./AnalyticalToolkit.module.css";

export function ToolkitCarousel({ children }: { children: ReactNode }) {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        <ul className={styles.group} aria-label="Analytical tools">{children}</ul>
        <ul className={styles.group} aria-hidden="true">{children}</ul>
      </div>
    </div>
  );
}
