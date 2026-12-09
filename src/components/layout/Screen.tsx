import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { colors, homeColors, space } from "#/styles/tokens.stylex";

const styles = stylex.create({
  screen: {
    paddingInline: space.xl,
    paddingTop: space.xl,
    paddingBottom: space["3xl"],
  },
  noTop: {
    paddingTop: 0,
  },
  canvas: {
    backgroundColor: colors.canvas,
    backgroundImage: `linear-gradient(${homeColors.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${homeColors.gridLine} 1px, transparent 1px)`,
    backgroundSize: "24px 24px",
  },
  focus: {
    backgroundColor: colors.focusCanvas,
  },
});

export function Screen({
  children,
  noTop = false,
  tone = "default",
  padded = true,
}: {
  children: ReactNode;
  noTop?: boolean;
  tone?: "default" | "focus";
  padded?: boolean;
}) {
  return (
    <div
      {...stylex.props(
        padded && styles.screen,
        noTop && styles.noTop,
        tone === "focus" ? styles.focus : styles.canvas,
      )}
    >
      {children}
    </div>
  );
}
