import { Theme } from "@astryxdesign/core/theme";
import { useEffect } from "react";
import type { ReactNode } from "react";

import { defaultThemeSlug, themes } from "#/astryx-themes";
import { resolveTheme, THEME_COLORS } from "#/lib/theme";

import { useAppStore } from "./AppStoreProvider";

export function AppTheme({ children }: { children: ReactNode }) {
  const { settings } = useAppStore();

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const resolved = resolveTheme(settings.theme, media.matches);
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", THEME_COLORS[resolved]);
    };
    apply();
    if (settings.theme !== "system") return;
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [settings.theme]);

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={settings.theme}>
      {children}
    </Theme>
  );
}
