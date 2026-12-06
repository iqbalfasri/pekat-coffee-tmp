import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { glass } from "#/styles/glass.stylex";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radius,
  space,
} from "#/styles/tokens.stylex";

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  icon?: ReactNode;
  compact?: boolean;
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    minWidth: 0,
    padding: space.md,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  compact: {
    padding: space.sm,
    borderColor: "transparent",
    backgroundColor: "transparent",
  },
  labelRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    minWidth: 0,
    color: colors.textMuted,
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.body,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
  },
  valueRow: {
    display: "flex",
    alignItems: "baseline",
    gap: "3px",
    minWidth: 0,
  },
  value: {
    fontFamily: fonts.display,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacings.heading,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  unit: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
});

export function MetricCard({ label, value, unit, icon, compact = false }: MetricCardProps) {
  return (
    <div {...stylex.props(styles.root, !compact && glass.panel, compact && styles.compact)}>
      <span {...stylex.props(styles.labelRow)}>
        {icon}
        <span {...stylex.props(styles.label)}>{label}</span>
      </span>
      <span {...stylex.props(styles.valueRow)}>
        <span {...stylex.props(styles.value)}>{value}</span>
        {unit ? <span {...stylex.props(styles.unit)}>{unit}</span> : null}
      </span>
    </div>
  );
}
