import type { ThemeMode } from "./types";

export function resolveTheme(mode: ThemeMode, systemPrefersDark: boolean): "light" | "dark" {
  if (mode === "system") return systemPrefersDark ? "dark" : "light";
  return mode;
}

export const THEME_COLORS = {
  light: "#FAFAF7",
  dark: "#171512",
} as const;
