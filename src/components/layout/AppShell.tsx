import * as stylex from "@stylexjs/stylex";
import { useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { colors, homeColors, shadows, sizes } from "#/styles/tokens.stylex";

import { BottomNav } from "./BottomNav";

interface AppShellProps {
  children: ReactNode;
  tone?: "default" | "focus";
  nav?: boolean;
}

const MAIN_NAV_ROUTES = new Set(["/", "/recipes", "/history", "/profile"]);

const styles = stylex.create({
  viewport: {
    minHeight: "100dvh",
    backgroundColor: colors.canvasMuted,
  },
  shell: {
    position: "relative",
    width: "100%",
    maxWidth: sizes.content,
    minHeight: "100dvh",
    marginInline: "auto",
    overflowX: "clip",
    backgroundColor: colors.canvas,
    backgroundImage: `linear-gradient(${homeColors.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${homeColors.gridLine} 1px, transparent 1px)`,
    backgroundSize: "24px 24px",
  },
  focus: {
    backgroundColor: colors.focusCanvas,
  },
  main: {
    minHeight: "100dvh",
  },
  withNav: {
    paddingBottom: "calc(64px + env(safe-area-inset-bottom))",
  },
  desktopFrame: {
    "@media (min-width: 640px)": {
      borderInlineWidth: 1,
      borderInlineStyle: "solid",
      borderInlineColor: colors.border,
      boxShadow: shadows.lg,
    },
  },
});

export function AppShell({ children, tone = "default", nav }: AppShellProps) {
  const location = useLocation();
  const showNav = nav ?? MAIN_NAV_ROUTES.has(location.pathname);

  return (
    <div {...stylex.props(styles.viewport)}>
      <div
        data-tone={tone}
        {...stylex.props(styles.shell, tone === "focus" && styles.focus, styles.desktopFrame)}
      >
        <main {...stylex.props(styles.main, showNav && styles.withNav)}>{children}</main>
        {showNav ? <BottomNav /> : null}
      </div>
    </div>
  );
}
