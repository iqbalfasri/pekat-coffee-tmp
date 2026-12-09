import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import {
  ClockIcon as Clock,
  CoffeeIcon as Coffee,
  SlidersHorizontalIcon as SlidersHorizontal,
  ThermometerIcon as Thermometer,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { useNavigate } from "@tanstack/react-router";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { RatingStars } from "#/components/ui/RatingStars";
import { resolveMethod } from "#/data/methods";
import { grindComparison } from "#/lib/brew";
import { ICON_SIZE } from "#/lib/constant";
import { primeAudio } from "#/lib/feedback";
import {
  formatBrewDate,
  formatRatio,
  formatTimer,
  formatTimeOfDay,
  formatVolume,
} from "#/lib/format";
import type { BrewLog } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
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

const styles = stylex.create({
  compareCard: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  compareGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: space.sm,
  },
  compareLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
  },
  compareLabelRow: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    color: colors.textMuted,
  },
  compareRecipe: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  compareValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  delta: {
    display: "inline-flex",
    alignSelf: "flex-start",
    marginTop: "3px",
    paddingBlock: "2px",
    paddingInline: "7px",
    borderRadius: radius.full,
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
  },
  deltaBrand: {
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  deltaNeutral: {
    backgroundColor: colors.surface,
    color: colors.textMuted,
  },
  deltaWarning: {
    backgroundColor: colors.warningSoft,
    color: colors.warning,
  },
  detailCopy: {
    minWidth: 0,
  },
  detailHero: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    marginBottom: space.lg,
  },
  detailIcon: {
    display: "grid",
    placeItems: "center",
    width: "52px",
    height: "52px",
    flexShrink: 0,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  detailMeta: {
    marginTop: "2px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textMuted,
  },
  detailName: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
  },
  dot: {
    width: "14px",
    height: "14px",
    borderRadius: radius.full,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
  },
  dotOn: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  dots: {
    display: "flex",
    gap: "5px",
  },
  notes: {
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.relaxed,
    color: colors.textSecondary,
  },
  ratingDate: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    paddingBlock: space.md,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    marginTop: space.xl,
    marginBottom: space.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  sheetAction: {
    flex: 1,
  },
  sheetActions: {
    display: "flex",
    gap: space.sm,
  },
  tastingLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textSecondary,
  },
  tastingList: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  tastingRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
});

export function BrewDetailSheet({ brew, onClose }: { brew: BrewLog | null; onClose: () => void }) {
  const navigate = useNavigate();
  const { settings, methodMap } = useAppStore();

  if (!brew) {
    return null;
  }

  const comparison = grindComparison(brew.grindActual, brew.grindRecipe);
  const timeDelta = brew.timeActualSec - brew.timeRecipeSec;
  const method = resolveMethod(methodMap, brew.method);

  const timeTone =
    Math.abs(timeDelta) <= 5
      ? styles.deltaNeutral
      : timeDelta > 0
        ? styles.deltaWarning
        : styles.deltaBrand;

  const grindTone = comparison === "sama" ? styles.deltaNeutral : styles.deltaWarning;

  return (
    <BottomSheet
      isOpen
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      label="Detail seduhan"
    >
      <Heading level={2}>Detail seduhan</Heading>
      <p {...stylex.props(styles.detailMeta)}>{formatBrewDate(brew.brewedAt)}</p>
      <div {...stylex.props(styles.detailHero)}>
        <span {...stylex.props(styles.detailIcon)}>
          <MethodIcon method={brew.method} size={ICON_SIZE.xlPlus} />
        </span>
        <div {...stylex.props(styles.detailCopy)}>
          <div {...stylex.props(styles.detailName)}>{brew.recipeName}</div>
          <div {...stylex.props(styles.detailMeta)}>
            {[method.label, brew.bean].filter(Boolean).join(" · ")}
          </div>
        </div>
      </div>

      <div {...stylex.props(styles.ratingRow)}>
        <RatingStars value={brew.rating} readOnly size="md" showValue />
        <span {...stylex.props(styles.ratingDate)}>{formatTimeOfDay(brew.brewedAt)}</span>
      </div>

      <h3 {...stylex.props(styles.sectionTitle)}>Aktual vs resep</h3>
      <div {...stylex.props(styles.compareGrid)}>
        <div {...stylex.props(styles.compareCard)}>
          <span {...stylex.props(styles.compareLabelRow)}>
            <Clock size={ICON_SIZE.tiny} />
            <span {...stylex.props(styles.compareLabel)}>Waktu</span>
          </span>
          <span {...stylex.props(styles.compareValue)}>{formatTimer(brew.timeActualSec)}</span>
          <span {...stylex.props(styles.compareRecipe)}>
            Resep {formatTimer(brew.timeRecipeSec)}
          </span>
          <span {...stylex.props(styles.delta, timeTone)}>
            {timeDelta === 0
              ? "sesuai"
              : `${timeDelta > 0 ? "+" : "−"}${formatTimer(Math.abs(timeDelta))}`}
          </span>
        </div>

        <div {...stylex.props(styles.compareCard)}>
          <span {...stylex.props(styles.compareLabelRow)}>
            <SlidersHorizontal size={ICON_SIZE.tiny} />
            <span {...stylex.props(styles.compareLabel)}>Gilingan</span>
          </span>
          <span {...stylex.props(styles.compareValue)}>{brew.grindActual}</span>
          <span {...stylex.props(styles.compareRecipe)}>Resep {brew.grindRecipe}</span>
          <span {...stylex.props(styles.delta, grindTone)}>{comparison}</span>
        </div>

        <div {...stylex.props(styles.compareCard)}>
          <span {...stylex.props(styles.compareLabelRow)}>
            <Coffee size={ICON_SIZE.tiny} />
            <span {...stylex.props(styles.compareLabel)}>Rasio</span>
          </span>
          <span {...stylex.props(styles.compareValue)}>{formatRatio(brew.ratio)}</span>
          <span {...stylex.props(styles.compareRecipe)}>
            {formatVolume(brew.waterMl, settings.unit)} air
          </span>
          <span {...stylex.props(styles.delta, styles.deltaNeutral)}>
            {formatRatio(brew.recipe.ratio)}
          </span>
        </div>

        <div {...stylex.props(styles.compareCard)}>
          <span {...stylex.props(styles.compareLabelRow)}>
            <Thermometer size={ICON_SIZE.tiny} />
            <span {...stylex.props(styles.compareLabel)}>Suhu</span>
          </span>
          <span {...stylex.props(styles.compareValue)}>{brew.tempC}°C</span>
          <span {...stylex.props(styles.compareRecipe)}>
            Dosis {formatVolume(brew.waterMl, settings.unit)}
          </span>
          <span {...stylex.props(styles.delta, styles.deltaNeutral)}>
            resep {brew.recipe.tempC}°C
          </span>
        </div>
      </div>

      <h3 {...stylex.props(styles.sectionTitle)}>Profil rasa</h3>
      <div {...stylex.props(styles.tastingList)}>
        <TastingRow label="Keasaman" value={brew.tasting.acidity} />
        <TastingRow label="Body" value={brew.tasting.body} />
        <TastingRow label="Rasa manis" value={brew.tasting.sweetness} />
        <TastingRow label="Kepahitan" value={brew.tasting.bitterness} />
      </div>

      <h3 {...stylex.props(styles.sectionTitle)}>Catatan</h3>
      <p {...stylex.props(styles.notes)}>{brew.notes || "Tidak ada catatan untuk seduhan ini."}</p>

      <div {...stylex.props(styles.sheetActions)}>
        <div {...stylex.props(styles.sheetAction)}>
          <Button
            width="100%"
            variant="secondary"
            label="Buka resep"
            onClick={() => {
              onClose();
              void navigate({
                to: "/recipes/$recipeId",
                params: { recipeId: brew.recipeId },
              });
            }}
          />
        </div>
        <div {...stylex.props(styles.sheetAction)}>
          <Button
            variant="primary"
            width="100%"
            label="Seduh lagi"
            onClick={() => {
              primeAudio();
              onClose();
              void navigate({
                to: "/brew/$recipeId",
                params: { recipeId: brew.recipeId },
                search: {
                  dose: brew.coffeeG,
                  ratio: brew.ratio,
                  autostart: 1,
                  beanId: undefined,
                  bean: brew.bean || undefined,
                },
              });
            }}
          />
        </div>
      </div>
    </BottomSheet>
  );
}

function TastingRow({ label, value }: { label: string; value: number }) {
  return (
    <div {...stylex.props(styles.tastingRow)}>
      <span {...stylex.props(styles.tastingLabel)}>{label}</span>
      <span {...stylex.props(styles.dots)} role="img" aria-label={`${label} ${value} dari 5`}>
        {[1, 2, 3, 4, 5].map((dot) => (
          <span key={dot} {...stylex.props(styles.dot, dot <= value && styles.dotOn)} />
        ))}
      </span>
    </div>
  );
}
