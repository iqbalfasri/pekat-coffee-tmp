import { IconButton } from "@astryxdesign/core/IconButton";
import { HeartIcon as Heart } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link } from "@tanstack/react-router";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { resolveMethod } from "#/data/methods";
import { ICON_SIZE } from "#/lib/constant";
import { formatDurationCompact, formatRatio, formatVolume, formatWeight } from "#/lib/format";
import type { Recipe } from "#/lib/types";
import type { UnitPreference } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { colors, fonts, fontSizes, fontWeights, lineHeights, space } from "#/styles/tokens.stylex";

const MONO = "'JetBrains Mono', ui-monospace, monospace";

interface RecipeCardProps {
  recipe: Recipe;
  unit: UnitPreference;
  onToggleFavorite?: () => void;
}

const styles = stylex.create({
  row: {
    position: "relative",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
    ":last-child": {
      borderBottomWidth: 0,
    },
  },
  link: {
    display: "grid",
    gridTemplateColumns: "24px minmax(0, 1fr) auto",
    alignItems: "center",
    columnGap: space.md,
    paddingBlock: "10px",
    paddingRight: "44px",
  },
  icon: {
    display: "grid",
    placeItems: "center",
    color: colors.textPrimary,
  },
  content: {
    minWidth: 0,
  },
  title: {
    display: "block",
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
    display: "block",
    overflow: "hidden",
    marginTop: "1px",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    lineHeight: lineHeights.snug,
    color: colors.textMuted,
    fontVariantNumeric: "tabular-nums",
  },
  time: {
    flexShrink: 0,
    fontFamily: MONO,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  favorite: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    zIndex: 1,
    display: "grid",
    placeItems: "center",
    width: "44px",
  },
});

export function RecipeCard({ recipe, unit, onToggleFavorite }: RecipeCardProps) {
  const { methodMap } = useAppStore();
  const method = resolveMethod(methodMap, recipe.method);

  return (
    <article {...stylex.props(styles.row)}>
      {onToggleFavorite ? (
        <div {...stylex.props(styles.favorite)}>
          <IconButton
            label={
              recipe.favorite
                ? `Hapus ${recipe.name} dari favorit`
                : `Simpan ${recipe.name} ke favorit`
            }
            variant={recipe.favorite ? "primary" : "ghost"}
            icon={<Heart size={ICON_SIZE.smPlus} weight={recipe.favorite ? "fill" : "regular"} />}
            onClick={onToggleFavorite}
          />
        </div>
      ) : null}
      <Link to="/recipes/$recipeId" params={{ recipeId: recipe.id }} {...stylex.props(styles.link)}>
        <span {...stylex.props(styles.icon)} aria-hidden="true">
          <MethodIcon method={recipe.method} size={ICON_SIZE.xl} />
        </span>
        <span {...stylex.props(styles.content)}>
          <span {...stylex.props(styles.title)}>{recipe.name}</span>
          <span {...stylex.props(styles.meta)}>
            {method.label} · {formatWeight(recipe.coffeeG, unit)} ·{" "}
            {formatVolume(recipe.waterMl, unit)} · {formatRatio(recipe.ratio)}
          </span>
        </span>
        <span {...stylex.props(styles.time)}>{formatDurationCompact(recipe.totalSec)}</span>
      </Link>
    </article>
  );
}
