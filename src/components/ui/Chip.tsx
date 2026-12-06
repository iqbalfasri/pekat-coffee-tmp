import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  radius,
  space,
} from "#/styles/tokens.stylex";

type ChipTone = "neutral" | "brand" | "accent" | "warning";

interface ChipProps {
  children: ReactNode;
  tone?: ChipTone;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  icon?: ReactNode;
  size?: "sm" | "md";
  ariaLabel?: string;
}

const styles = stylex.create({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: space.xs,
    flexShrink: 0,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radius.sm,
    fontFamily: fonts.ui,
    fontWeight: fontWeights.medium,
    lineHeight: 1,
    whiteSpace: "nowrap",
    transitionProperty: "background-color, border-color, color",
    transitionDuration: duration.fast,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
  },
  sm: {
    height: "32px",
    paddingInline: space.md,
    fontSize: fontSizes.label,
  },
  md: {
    height: "40px",
    paddingInline: space.lg,
    fontSize: fontSizes.bodySm,
  },
  interactive: {
    cursor: "pointer",
    ":active": { transform: "scale(0.97)" },
  },
  neutral: {
    backgroundColor: colors.glass,
    backdropFilter: "blur(12px) saturate(1.04)",
    borderColor: colors.border,
    color: colors.textSecondary,
    ":hover": {
      borderColor: colors.borderStrong,
      color: colors.textPrimary,
    },
  },
  brand: {
    backgroundColor: colors.brandSoft,
    borderColor: "transparent",
    color: colors.brand,
  },
  accent: {
    backgroundColor: colors.accentSoft,
    borderColor: "transparent",
    color: colors.textPrimary,
  },
  warning: {
    backgroundColor: colors.warningSoft,
    borderColor: "transparent",
    color: colors.warning,
  },
  selected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
    color: colors.onAccent,
    ":hover": {
      backgroundColor: colors.accentHover,
      borderColor: colors.accentHover,
      color: colors.onAccent,
    },
  },
  disabled: {
    opacity: 0.45,
    cursor: "not-allowed",
  },
  icon: {
    display: "inline-flex",
    flexShrink: 0,
  },
});

export function Chip({
  children,
  tone = "neutral",
  selected = false,
  disabled = false,
  onClick,
  icon,
  size = "md",
  ariaLabel,
}: ChipProps) {
  const className = stylex.props(
    styles.base,
    styles[size],
    !selected && styles[tone],
    selected && styles.selected,
    onClick && styles.interactive,
    disabled && styles.disabled,
  );

  const content = (
    <>
      {icon ? <span {...stylex.props(styles.icon)}>{icon}</span> : null}
      <span>{children}</span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-pressed={selected}
        {...className}
      >
        {content}
      </button>
    );
  }

  return (
    <span {...className} aria-label={ariaLabel}>
      {content}
    </span>
  );
}
