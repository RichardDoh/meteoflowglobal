// Theme handling adapted from meteoflow/src/lib/theme.ts: light, dark or
// system; persisted per device; system follows the OS live.
export type ThemeChoice = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";
export const THEME_KEY = "mf-corporate-theme";

export function isThemeChoice(v: unknown): v is ThemeChoice {
  return v === "light" || v === "dark" || v === "system";
}

export function resolveTheme(choice: ThemeChoice, prefersDark: boolean): ResolvedTheme {
  if (choice === "system") return prefersDark ? "dark" : "light";
  return choice;
}

/**
 * Runs inline in <head> before first paint so there is no flash of the wrong
 * theme. Kept tiny and dependency-free; mirrors resolveTheme above.
 */
export const themeInitScript = `(function(){try{var c=localStorage.getItem("${THEME_KEY}");if(c!=="light"&&c!=="dark")c=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",c)}catch(e){document.documentElement.setAttribute("data-theme","light")}})();`;
