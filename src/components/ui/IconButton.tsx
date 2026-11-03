import * as stylex from "@stylexjs/stylex";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { colors, duration, radius, shadows, sizes } from "#/styles/tokens.stylex";

type IconButtonVariant = "ghost" | "surface" | "accent" | "danger";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon: ReactNode;
  variant?: IconButtonVariant;
  size?: "sm" | "md";
}

const styles = stylex.create({
  base: {
    display: "inline-grid",
    placeItems: "center",
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: radius.full,
    cursor: "pointer",
    transitionProperty: "background-color, border-color, color, transform",
    transitionDuration: duration.fast,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    ":active": {
      transform: "scale(0.94)",
    },
    ":disabled": {
      opacity: 0.4,
      cursor: "not-allowed",
    },
  },
  sm: {
    width: "36px",
    height: "36px",
  },
  md: {
    width: sizes.touch,
    height: sizes.touch,
  },
  ghost: {
    backgroundColor: "transparent",
    color: colors.textSecondary,
    ":hover": {
      backgroundColor: colors.surfaceMuted,
      color: colors.textPrimary,
    },
  },
  surface: {
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    borderColor: colors.border,
    boxShadow: shadows.xs,
    ":hover": {
      backgroundColor: colors.surfaceMuted,
    },
  },
  accent: {
    backgroundColor: colors.accent,
    color: colors.onAccent,
    borderColor: colors.accent,
    ":hover": {
      backgroundColor: colors.accentHover,
    },
  },
  danger: {
    backgroundColor: colors.dangerSoft,
    color: colors.danger,
    borderColor: colors.dangerSoft,
    ":hover": {
      borderColor: colors.danger,
    },
  },
});

export function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "md",
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      {...stylex.props(styles.base, styles[size], styles[variant])}
      {...rest}
    >
      {icon}
    </button>
  );
}
