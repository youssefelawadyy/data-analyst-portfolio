import { navigation } from "../content/profile";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./SiteNavigation.module.css";

export function SiteNavigation({ fromProject = false }: { fromProject?: boolean }) {
  return (
    <header className={styles.header}>
      <nav aria-label="Main navigation" className={styles.pill}>
        {navigation.map(({ label, id }) => <a key={id} href={`${fromProject ? "/" : ""}#${id}`}>{label}</a>)}
        <ThemeToggle />
      </nav>
    </header>
  );
}
