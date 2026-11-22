import { HeartIcon as Heart } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link } from "@tanstack/react-router";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { Chip } from "#/components/ui/Chip";
import { IconButton } from "#/components/ui/IconButton";
import { resolveMethod } from "#/data/methods";
import { formatDurationCompact, formatRatio, formatVolume, formatWeight } from "#/lib/format";
import type { Recipe } from "#/lib/types";
import type { UnitPreference } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

interface RecipeCardProps {
  recipe: Recipe;
  unit: UnitPreference;
  compact?: boolean;
  onToggleFavorite?: () => void;
}

const styles = stylex.create({
  card: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    padding: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
    transitionProperty: "border-color, transform, box-shadow",
    transitionDuration: duration.base,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    ":hover": {
      borderColor: colors.borderStrong,
      boxShadow: shadows.sm,
      transform: "translateY(-1px)",
    },
  },
  compact: {
    width: "272px",
    flexShrink: 0,
  },
  link: {
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
    paddingRight: "38px",
  },
  top: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
    marginBottom: space.md,
  },
  methodIcon: {
    display: "grid",
    placeItems: "center",
    width: "36px",
    height: "36px",
    flexShrink: 0,
    borderRadius: radius.sm,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  method: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.textMuted,
  },
  favorite: {
    position: "absolute",
    top: "12px",
    right: "12px",
    zIndex: 1,
  },
  title: {
    marginBottom: space.xxs,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    letterSpacing: "-0.01em",
    color: colors.textPrimary,
  },
  bean: {
    marginBottom: space.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  description: {
    display: "-webkit-box",
    overflow: "hidden",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 2,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textSecondary,
  },
  notes: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginTop: space.md,
  },
  metrics: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "6px",
    marginTop: space.md,
    paddingTop: space.md,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
  metric: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  separator: {
    width: "3px",
    height: "3px",
    borderRadius: radius.full,
    backgroundColor: colors.borderStrong,
  },
});

export function RecipeCard({ recipe, unit, compact = false, onToggleFavorite }: RecipeCardProps) {
  const { methodMap } = useAppStore();
  const method = resolveMethod(methodMap, recipe.method);

  return (
    <article {...stylex.props(styles.card, compact && styles.compact)}>
      {onToggleFavorite ? (
        <div {...stylex.props(styles.favorite)}>
          <IconButton
            size="sm"
            label={
              recipe.favorite
                ? `Hapus ${recipe.name} dari favorit`
                : `Simpan ${recipe.name} ke favorit`
            }
            variant={recipe.favorite ? "accent" : "ghost"}
            icon={<Heart size={17} weight={recipe.favorite ? "fill" : "regular"} />}
            onClick={onToggleFavorite}
          />
        </div>
      ) : null}
      <Link to="/recipes/$recipeId" params={{ recipeId: recipe.id }} {...stylex.props(styles.link)}>
        <div {...stylex.props(styles.top)}>
          <span {...stylex.props(styles.methodIcon)}>
            <MethodIcon method={recipe.method} size={20} />
          </span>
          <span {...stylex.props(styles.method)}>{method.label}</span>
        </div>
        <h3 {...stylex.props(styles.title)}>{recipe.name}</h3>
        {recipe.bean || recipe.origin ? (
          <p {...stylex.props(styles.bean)}>
            {[recipe.bean, recipe.origin].filter(Boolean).join(" · ")}
          </p>
        ) : null}
        {!compact ? <p {...stylex.props(styles.description)}>{recipe.description}</p> : null}
        {!compact ? (
          <div {...stylex.props(styles.notes)}>
            {recipe.notes.slice(0, 3).map((note) => (
              <Chip key={note} size="sm" tone="brand">
                {note}
              </Chip>
            ))}
          </div>
        ) : null}
        <div {...stylex.props(styles.metrics)}>
          <span {...stylex.props(styles.metric)}>{formatWeight(recipe.coffeeG, unit)}</span>
          <span {...stylex.props(styles.separator)} aria-hidden="true" />
          <span {...stylex.props(styles.metric)}>{formatVolume(recipe.waterMl, unit)}</span>
          <span {...stylex.props(styles.separator)} aria-hidden="true" />
          <span {...stylex.props(styles.metric)}>{formatRatio(recipe.ratio)}</span>
          <span {...stylex.props(styles.separator)} aria-hidden="true" />
          <span {...stylex.props(styles.metric)}>{formatDurationCompact(recipe.totalSec)}</span>
        </div>
      </Link>
    </article>
  );
}
