import { CircleNotchIcon as CircleNotch } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radius,
  sizes,
  space,
} from "#/styles/tokens.stylex";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

const spin = stylex.keyframes({
  from: { transform: "rotate(0deg)" },
  to: { transform: "rotate(360deg)" },
});

const styles = stylex.create({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    minWidth: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: radius.md,
    fontFamily: fonts.ui,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.none,
    letterSpacing: "0.005em",
    whiteSpace: "nowrap",
    textDecoration: "none",
    userSelect: "none",
    cursor: "pointer",
    transitionProperty: "background-color, border-color, color, transform",
    transitionDuration: duration.fast,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    ":active": {
      transform: "scale(0.975)",
    },
    ":disabled": {
      opacity: 0.45,
      cursor: "not-allowed",
      transform: "none",
    },
  },
  primary: {
    backgroundColor: colors.accent,
    color: colors.onAccent,
    borderColor: colors.accent,
    ":hover": {
      backgroundColor: colors.accentHover,
      borderColor: colors.accentHover,
    },
  },
  secondary: {
    backgroundColor: "transparent",
    color: colors.textPrimary,
    borderColor: colors.borderStrong,
    ":hover": {
      backgroundColor: colors.surfaceMuted,
    },
  },
  ghost: {
    backgroundColor: "transparent",
    color: colors.brand,
    borderColor: "transparent",
    ":hover": {
      backgroundColor: colors.brandSoft,
    },
  },
  destructive: {
    backgroundColor: colors.dangerSoft,
    color: colors.danger,
    borderColor: colors.dangerSoft,
    ":hover": {
      borderColor: colors.danger,
    },
  },
  sm: {
    height: sizes.buttonSm,
    paddingInline: space.md,
    fontSize: fontSizes.bodySm,
  },
  md: {
    height: sizes.button,
    paddingInline: space.xl,
    fontSize: fontSizes.body,
  },
  lg: {
    height: sizes.buttonLg,
    paddingInline: space["2xl"],
    fontSize: fontSizes.bodyLg,
  },
  fullWidth: {
    width: "100%",
  },
  iconOnly: {
    display: "inline-flex",
    flexShrink: 0,
  },
  spinner: {
    animationName: spin,
    animationDuration: "900ms",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },
  content: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    minWidth: 0,
  },
});

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  children,
  type = "button",
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...stylex.props(styles.base, styles[variant], styles[size], fullWidth && styles.fullWidth)}
      {...rest}
    >
      {loading ? (
        <CircleNotch size={18} weight="bold" {...stylex.props(styles.spinner)} aria-hidden="true" />
      ) : leadingIcon ? (
        <span {...stylex.props(styles.iconOnly)} aria-hidden="true">
          {leadingIcon}
        </span>
      ) : null}
      <span {...stylex.props(styles.content)}>{children}</span>
      {trailingIcon ? (
        <span {...stylex.props(styles.iconOnly)} aria-hidden="true">
          {trailingIcon}
        </span>
      ) : null}
    </button>
  );
}
