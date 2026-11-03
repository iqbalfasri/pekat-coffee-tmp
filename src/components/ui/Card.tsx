import * as stylex from "@stylexjs/stylex";
import type { HTMLAttributes, ReactNode } from "react";

import { colors, radius, shadows, space } from "#/styles/tokens.stylex";

type CardVariant = "default" | "soft" | "outline" | "focus";
type CardPadding = "none" | "md" | "lg";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  children: ReactNode;
}

const styles = stylex.create({
  base: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    boxShadow: shadows.xs,
  },
  default: {},
  soft: {
    backgroundColor: colors.surfaceMuted,
    borderColor: "transparent",
    boxShadow: shadows.none,
  },
  outline: {
    backgroundColor: "transparent",
    borderColor: colors.border,
    boxShadow: shadows.none,
  },
  focus: {
    backgroundColor: colors.focusSurface,
    borderColor: colors.focusBorder,
    boxShadow: shadows.none,
  },
  none: { padding: 0 },
  md: { padding: space.lg },
  lg: { padding: space.xl },
});

export function Card({ variant = "default", padding = "lg", children, ...rest }: CardProps) {
  return (
    <div {...stylex.props(styles.base, styles[variant], styles[padding])} {...rest}>
      {children}
    </div>
  );
}
