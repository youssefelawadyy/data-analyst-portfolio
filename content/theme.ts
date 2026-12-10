export const themeKey = "portfolio-theme";
export const systemThemeQuery = "(prefers-color-scheme: dark)";

export const themeScript = `(() => {
  let saved;
  try { saved = localStorage.getItem(${JSON.stringify(themeKey)}); } catch {}
  document.documentElement.dataset.theme = saved === "light" || saved === "dark"
    ? saved : matchMedia(${JSON.stringify(systemThemeQuery)}).matches ? "dark" : "light";
})();`;
