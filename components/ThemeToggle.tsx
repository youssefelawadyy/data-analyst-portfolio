"use client";

import { useEffect, useState } from "react";
import { systemThemeQuery, themeKey } from "../content/theme";
import styles from "./SiteNavigation.module.css";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const system = matchMedia(systemThemeQuery);
    const update = () => setDark(root.dataset.theme === "dark");
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    update();

    function applyPreference(saved: string | null) {
      root.dataset.theme = saved === "dark" || saved === "light" ? saved : system.matches ? "dark" : "light";
    }

    function onSystemChange() {
      if (root.dataset.themeManual === "true") return;
      try { applyPreference(localStorage.getItem(themeKey)); }
      catch { applyPreference(null); }
    }

    function onStorage(event: StorageEvent) {
      if (event.key !== themeKey && event.key !== null) return;
      delete root.dataset.themeManual;
      applyPreference(event.newValue);
    }

    system.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      observer.disconnect();
      system.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(themeKey, next); }
    catch { root.dataset.themeManual = "true"; }
  }

  return (
    <button type="button" className={styles.themeToggle} aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
      <svg className={styles.moon} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.5 14.5a8.8 8.8 0 0 1-11-11 8.8 8.8 0 1 0 11 11Z" />
      </svg>
      <svg className={styles.sun} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19" />
      </svg>
    </button>
  );
}
