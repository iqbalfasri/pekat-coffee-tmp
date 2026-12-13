import { Button } from "@astryxdesign/core/Button";
import { ArrowLeftIcon as ArrowLeft, PlayIcon as Play } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { StepTimeline } from "#/components/brew/StepTimeline";
import { AppShell } from "#/components/layout/AppShell";
import { ICON_SIZE } from "#/lib/constant";
import { formatDurationLong, formatRatio, formatVolume, formatWeight } from "#/lib/format";
import type { Recipe, UnitPreference } from "#/lib/types";
import { glass } from "#/styles/glass.stylex";
import {
  colors,
  duration,
  fontSizes,
  fontWeights,
  fonts,
  letterSpacings,
  lineHeights,
  radius,
  space,
  zIndex,
} from "#/styles/tokens.stylex";

interface BrewReadyProps {
  recipe: Recipe;
  methodLabel: string;
  bean?: string;
  unit: UnitPreference;
  onStart: () => void;
  onBack: () => void;
}

const styles = stylex.create({
  page: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100dvh",
    paddingInline: space.xl,
    paddingTop: "max(12px, env(safe-area-inset-top))",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
  },
  back: {
    display: "grid",
    placeItems: "center",
    width: "44px",
    height: "44px",
    flexShrink: 0,
    borderRadius: radius.full,
    backgroundColor: colors.focusSurface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
    color: colors.focusText,
    transitionProperty: "background-color, transform",
    transitionDuration: duration.fast,
    ":hover": {
      backgroundColor: colors.focusSurfaceRaised,
    },
    ":active": {
      transform: "scale(0.94)",
    },
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
    textAlign: "center",
  },
  recipeName: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.focusText,
  },
  recipeMeta: {
    marginTop: "2px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.focusTextMuted,
  },
  headerSpacer: {
    width: "44px",
    height: "44px",
    flexShrink: 0,
  },
  content: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
    paddingBlock: space.xl,
  },
  intro: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.focusAccent,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSizes.heading,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.heading,
    letterSpacing: letterSpacings.heading,
    color: colors.focusText,
  },
  body: {
    marginTop: "2px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.relaxed,
    color: colors.focusTextMuted,
  },
  specCard: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: space.md,
    padding: space.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
  },
  specCell: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    minWidth: 0,
  },
  specLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    color: colors.focusTextMuted,
  },
  specValue: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.focusText,
  },
  stepsCard: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
    padding: space.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.focusBorder,
  },
  stepsHeader: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: space.sm,
  },
  stepsTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.focusText,
  },
  stepsTime: {
    fontFamily: fonts.display,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.focusTextMuted,
    fontVariantNumeric: "tabular-nums",
  },
  footer: {
    position: "sticky",
    bottom: 0,
    zIndex: zIndex.nav,
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    marginTop: "auto",
    paddingTop: space.md,
    paddingBottom: "calc(20px + env(safe-area-inset-bottom))",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.focusBorder,
  },
  footerNote: {
    textAlign: "center",
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    color: colors.focusTextMuted,
  },
});

export function BrewReady({ recipe, methodLabel, bean, unit, onStart, onBack }: BrewReadyProps) {
  const specs = [
    { label: "Biji", value: bean || recipe.bean || recipe.origin || "—" },
    { label: "Dosis", value: formatWeight(recipe.coffeeG, unit) },
    { label: "Air", value: formatVolume(recipe.waterMl, unit) },
    { label: "Rasio", value: formatRatio(recipe.ratio) },
    { label: "Suhu", value: `${Math.round(recipe.tempC)}°C` },
    { label: "Giling", value: recipe.grind || "—" },
  ];

  return (
    <AppShell nav={false} tone="focus">
      <div {...stylex.props(styles.page)}>
        <header {...stylex.props(styles.header)}>
          <button
            type="button"
            aria-label="Kembali ke resep"
            onClick={onBack}
            {...stylex.props(styles.back, glass.control)}
          >
            <ArrowLeft size={ICON_SIZE.lg} weight="bold" />
          </button>
          <div {...stylex.props(styles.headerCopy)}>
            <div {...stylex.props(styles.recipeName)}>{recipe.name}</div>
            <div {...stylex.props(styles.recipeMeta)}>
              {[methodLabel, bean, formatWeight(recipe.coffeeG, unit), formatRatio(recipe.ratio)]
                .filter(Boolean)
                .join(" · ")}
            </div>
          </div>
          <span {...stylex.props(styles.headerSpacer)} />
        </header>

        <div {...stylex.props(styles.content)}>
          <div {...stylex.props(styles.intro)}>
            <span {...stylex.props(styles.eyebrow)}>
              <MethodIcon method={recipe.method} size={ICON_SIZE.tiny} />
              Persiapan
            </span>
            <h1 {...stylex.props(styles.title)}>Sudah siap seduh?</h1>
            <p {...stylex.props(styles.body)}>
              Timer belum berjalan. Siapkan alat dan bahan dulu, lalu mulai saat kamu benar-benar
              siap.
            </p>
          </div>

          <section {...stylex.props(styles.specCard, glass.panel)} aria-label="Ringkasan resep">
            {specs.map((spec) => (
              <div key={spec.label} {...stylex.props(styles.specCell)}>
                <span {...stylex.props(styles.specLabel)}>{spec.label}</span>
                <span {...stylex.props(styles.specValue)}>{spec.value}</span>
              </div>
            ))}
          </section>

          <section {...stylex.props(styles.stepsCard, glass.panel)} aria-label="Alur seduh">
            <div {...stylex.props(styles.stepsHeader)}>
              <span {...stylex.props(styles.stepsTitle)}>Alur seduh</span>
              <span {...stylex.props(styles.stepsTime)}>{formatDurationLong(recipe.totalSec)}</span>
            </div>
            <StepTimeline steps={recipe.steps} unit={unit} />
          </section>
        </div>

        <footer {...stylex.props(styles.footer, glass.strong)}>
          <p {...stylex.props(styles.footerNote)}>
            Timer baru mulai dari langkah 1 setelah kamu menekan tombol di bawah.
          </p>
          <Button
            variant="primary"
            width="100%"
            size="lg"
            icon={<Play size={ICON_SIZE.md} weight="fill" />}
            label="Siap, mulai seduh"
            onClick={onStart}
          />
          <Button width="100%" variant="ghost" label="Kembali ke resep" onClick={onBack} />
        </footer>
      </div>
    </AppShell>
  );
}
