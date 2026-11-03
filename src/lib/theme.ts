import * as stylex from "@stylexjs/stylex";

import { darkTheme } from "#/styles/themes.stylex";

import type { ThemeMode } from "./types";

export const SETTINGS_STORAGE_KEY = "pekat-coffee:settings:v1";
export const RECIPES_STORAGE_KEY = "pekat-coffee:recipes:v1";
export const BREWS_STORAGE_KEY = "pekat-coffee:brews:v1";
export const ONBOARDED_STORAGE_KEY = "pekat-coffee:onboarded:v1";

export const darkThemeClasses = (stylex.props(darkTheme).className ?? "")
  .split(/\s+/)
  .filter(Boolean);

export function readStoredThemeMode(): ThemeMode {
  if (typeof window === "undefined") return "system";
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return "system";
    const parsed = JSON.parse(raw) as { theme?: ThemeMode };
    if (parsed.theme === "light" || parsed.theme === "dark" || parsed.theme === "system") {
      return parsed.theme;
    }
  } catch {
    // Ignore malformed storage and use the system preference.
  }
  return "system";
}

export function resolveTheme(mode: ThemeMode, systemPrefersDark: boolean): "light" | "dark" {
  if (mode === "system") return systemPrefersDark ? "dark" : "light";
  return mode;
}

export function applyTheme(mode: ThemeMode, systemPrefersDark: boolean): void {
  if (typeof document === "undefined") return;
  const resolved = resolveTheme(mode, systemPrefersDark);
  const root = document.documentElement;
  root.dataset.theme = resolved;
  for (const className of darkThemeClasses) {
    root.classList.toggle(className, resolved === "dark");
  }
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", resolved === "dark" ? "#20251D" : "#F6F4EC");
}

const darkThemeToggleScript = darkThemeClasses
  .map(
    (className) => `document.documentElement.classList.toggle(${JSON.stringify(className)},dark);`,
  )
  .join("");

export const themeInitScript = `(function(){try{var raw=localStorage.getItem(${JSON.stringify(
  SETTINGS_STORAGE_KEY,
)});var mode=raw?JSON.parse(raw).theme:'system';if(mode!=='light'&&mode!=='dark'){mode='system'}var dark=mode==='dark'||(mode==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light';${darkThemeToggleScript}}catch(e){document.documentElement.dataset.theme='light'}})();`;
