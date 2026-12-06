import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { resolveMethod } from "#/data/methods";
import { ICON_SIZE } from "#/lib/constant";
import { formatRatio, formatTimer, formatVolume, formatWeight } from "#/lib/format";
import type { Recipe, UnitPreference } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { glass } from "#/styles/glass.stylex";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

interface BrewSummaryCardProps {
  recipe: Recipe;
  coffeeG: number;
  waterMl: number;
  ratio: number;
  timeSec: number;
  unit: UnitPreference;
  label?: string;
  footer?: ReactNode;
}

const styles = stylex.create({
  root: {
    padding: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
  },
  top: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
  },
  icon: {
    display: "grid",
    placeItems: "center",
    width: "44px",
    height: "44px",
    flexShrink: 0,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  copy: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: 0,
  },
  label: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.brand,
  },
  name: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
  },
  meta: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textMuted,
  },
  metrics: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: space.sm,
    marginTop: space.lg,
    paddingTop: space.lg,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
  metric: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: 0,
  },
  metricLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
    color: colors.textMuted,
  },
  metricValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  metricUnit: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  metricValueCompact: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.snug,
  },
  footer: {
    marginTop: space.lg,
    paddingTop: space.md,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
});

export function BrewSummaryCard({
  recipe,
  coffeeG,
  waterMl,
  ratio,
  timeSec,
  unit,
  label = "Ringkasan seduhan",
  footer,
}: BrewSummaryCardProps) {
  const { methodMap } = useAppStore();
  const method = resolveMethod(methodMap, recipe.method);
  const weight = formatWeight(coffeeG, unit);
  const volume = formatVolume(waterMl, unit);

  return (
    <section {...stylex.props(styles.root, glass.panel)}>
      <div {...stylex.props(styles.top)}>
        <span {...stylex.props(styles.icon)}>
          <MethodIcon method={recipe.method} size={ICON_SIZE.xl} />
        </span>
        <div {...stylex.props(styles.copy)}>
          <span {...stylex.props(styles.label)}>{label}</span>
          <span {...stylex.props(styles.name)}>{recipe.name}</span>
          <span {...stylex.props(styles.meta)}>
            {[method.label, recipe.bean].filter(Boolean).join(" · ")}
          </span>
        </div>
      </div>
      <div {...stylex.props(styles.metrics)}>
        <div {...stylex.props(styles.metric)}>
          <span {...stylex.props(styles.metricLabel)}>Kopi</span>
          <span {...stylex.props(styles.metricValue)}>{weight}</span>
        </div>
        <div {...stylex.props(styles.metric)}>
          <span {...stylex.props(styles.metricLabel)}>Air</span>
          <span {...stylex.props(styles.metricValue)}>{volume}</span>
        </div>
        <div {...stylex.props(styles.metric)}>
          <span {...stylex.props(styles.metricLabel)}>Rasio</span>
          <span {...stylex.props(styles.metricValue)}>{formatRatio(ratio)}</span>
        </div>
        <div {...stylex.props(styles.metric)}>
          <span {...stylex.props(styles.metricLabel)}>Waktu</span>
          <span {...stylex.props(styles.metricValue)}>{formatTimer(timeSec)}</span>
        </div>
        <div {...stylex.props(styles.metric)}>
          <span {...stylex.props(styles.metricLabel)}>Suhu</span>
          <span {...stylex.props(styles.metricValue)}>{recipe.tempC}°C</span>
        </div>
        <div {...stylex.props(styles.metric)}>
          <span {...stylex.props(styles.metricLabel)}>Grind</span>
          <span
            {...stylex.props(
              styles.metricValue,
              recipe.grind.length > 8 && styles.metricValueCompact,
            )}
          >
            {recipe.grind}
          </span>
        </div>
      </div>
      {footer ? <div {...stylex.props(styles.footer)}>{footer}</div> : null}
    </section>
  );
}
