import * as stylex from "@stylexjs/stylex";

import { darkTheme } from "#/styles/themes.stylex";

import type { ThemeMode } from "./types";

export const darkThemeClasses = (stylex.props(darkTheme).className ?? "")
  .split(/\s+/)
  .filter(Boolean);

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

export const themeInitScript = `(function(){try{var dark=window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=dark?'dark':'light';${darkThemeToggleScript}}catch(e){document.documentElement.dataset.theme='light'}})();`;
