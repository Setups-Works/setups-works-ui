/** Sets the classes from what is saved. Runs before the first paint, so it must stand alone. */
export function applyTheme() {
  const root = document.documentElement;
  let scheme = "system";
  let accent = "ink";
  try {
    scheme = localStorage.getItem("scheme") ?? scheme;
    accent = localStorage.getItem("accent") ?? accent;
  } catch {
    // storage is blocked: use the defaults
  }
  const dark = scheme === "dark" || (scheme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  root.classList.toggle("dark", dark);
  root.classList.toggle("cream", scheme === "cream");
  root.dataset.scheme = scheme;
  root.dataset.accent = accent;
}
export const themeScript = `(${applyTheme.toString()})()`;
