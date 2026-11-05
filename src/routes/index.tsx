import {
  CaretRightIcon as CaretRight,
  DropIcon as Drop,
  PlayIcon as Play,
  SparkleIcon as Sparkle,
  TimerIcon as Timer,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Avatar } from "#/components/brand/Avatar";
import { MethodIcon } from "#/components/brand/MethodIcon";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { PageHeader } from "#/components/layout/TopBar";
import { RecipeCard } from "#/components/recipe/RecipeCard";
import { BottomSheet } from "#/components/ui/BottomSheet";
import { Button } from "#/components/ui/Button";
import { Chip } from "#/components/ui/Chip";
import { NumberField } from "#/components/ui/NumberField";
import { RatingStars } from "#/components/ui/RatingStars";
import { SectionHeader } from "#/components/ui/SectionHeader";
import { Slider } from "#/components/ui/Slider";
import { METHOD_LIST, METHODS } from "#/data/methods";
import { recipeByMethod } from "#/data/recipes";
import { primeAudio } from "#/lib/feedback";
import {
  formatDateGroup,
  formatHomeDate,
  formatRatio,
  formatTimeOfDay,
  formatVolume,
  formatVolumeParts,
  formatWeight,
  waterFor,
} from "#/lib/format";
import type { BrewMethodId, Recipe } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";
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

export const Route = createFileRoute("/")({
  component: HomePage,
});

const PRESET_RATIOS = [14, 15, 16, 17, 18];

const defaultRecipeFor = (
  methodRecipes: Recipe[],
  lastBrewRecipeId?: string,
): Recipe | undefined => {
  return (
    methodRecipes.find((recipe) => recipe.id === lastBrewRecipeId) ??
    methodRecipes.find((recipe) => recipe.favorite) ??
    methodRecipes.find((recipe) => !recipe.isCustom) ??
    methodRecipes[0]
  );
};

const styles = stylex.create({
  quickCard: {
    padding: space.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.sm,
  },
  quickTop: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: space.md,
    marginBottom: space.lg,
  },
  quickTitleRow: {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
  },
  quickTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    letterSpacing: letterSpacings.heading,
    color: colors.textPrimary,
  },
  quickSubtitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  sparkBadge: {
    display: "grid",
    placeItems: "center",
    width: "36px",
    height: "36px",
    flexShrink: 0,
    borderRadius: radius.full,
    backgroundColor: colors.accentSoft,
    color: colors.textPrimary,
  },
  methodRow: {
    display: "flex",
    gap: space.sm,
    marginInline: `calc(${space.xl} * -1)`,
    paddingInline: space.xl,
    paddingBottom: space.sm,
    overflowX: "auto",
    scrollbarWidth: "none",
    "::-webkit-scrollbar": {
      display: "none",
    },
  },
  method: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    width: "84px",
    height: "78px",
    flexShrink: 0,
    paddingInline: space.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    backgroundColor: colors.surfaceMuted,
    color: colors.textSecondary,
    transitionProperty: "background-color, border-color, color, transform",
    transitionDuration: duration.fast,
    transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
    ":hover": {
      borderColor: colors.borderStrong,
    },
    ":active": {
      transform: "scale(0.97)",
    },
  },
  methodActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
    color: colors.onAccent,
  },
  methodLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    lineHeight: 1.1,
    textAlign: "center",
  },
  recipeRow: {
    display: "flex",
    gap: space.sm,
    marginInline: `calc(${space.xl} * -1)`,
    paddingInline: space.xl,
    paddingBottom: space.xxs,
    overflowX: "auto",
    scrollbarWidth: "none",
    "::-webkit-scrollbar": {
      display: "none",
    },
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
    marginTop: space.lg,
  },
  ratioBlock: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
  },
  ratioHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
  fieldLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textSecondary,
  },
  ratioHint: {
    fontFamily: fonts.display,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  chipRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: space.sm,
  },
  output: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: space.xxs,
    padding: space.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.brandSoft,
    overflow: "hidden",
  },
  outputTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
  outputLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.brand,
  },
  outputIcon: {
    display: "grid",
    placeItems: "center",
    width: "32px",
    height: "32px",
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    color: colors.brand,
  },
  outputValueRow: {
    display: "flex",
    alignItems: "baseline",
    gap: "6px",
    minWidth: 0,
  },
  outputValue: {
    fontFamily: fonts.display,
    fontSize: "48px",
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.none,
    letterSpacing: "-0.045em",
    color: colors.brand,
    fontVariantNumeric: "tabular-nums",
  },
  outputUnit: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.medium,
    color: colors.brand,
  },
  outputEquation: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textSecondary,
  },
  ctaBlock: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
  },
  ctaHint: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  section: {
    marginTop: space["3xl"],
  },
  lastCard: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    padding: space.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
    transitionProperty: "border-color, box-shadow, transform",
    transitionDuration: duration.base,
    ":hover": {
      borderColor: colors.borderStrong,
      boxShadow: shadows.sm,
      transform: "translateY(-1px)",
    },
  },
  lastIcon: {
    display: "grid",
    placeItems: "center",
    width: "46px",
    height: "46px",
    flexShrink: 0,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  lastCopy: {
    flex: 1,
    minWidth: 0,
  },
  lastName: {
    display: "block",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
  },
  lastMeta: {
    display: "block",
    marginTop: "2px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  lastRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "4px",
    flexShrink: 0,
  },
  lastTime: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.textSecondary,
  },
  lastChevron: {
    color: colors.textMuted,
  },
  recRow: {
    display: "flex",
    gap: space.md,
    marginInline: `calc(${space.xl} * -1)`,
    paddingInline: space.xl,
    paddingBottom: space.sm,
    overflowX: "auto",
    scrollbarWidth: "none",
    "::-webkit-scrollbar": {
      display: "none",
    },
  },
  sheetValue: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: space.xs,
    paddingBlock: space.xl,
    marginBottom: space.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  sheetRatio: {
    fontFamily: fonts.display,
    fontSize: fontSizes.displaySm,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.none,
    letterSpacing: letterSpacings.display,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  sheetCaption: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textMuted,
  },
  quickSheetChips: {
    display: "flex",
    flexWrap: "wrap",
    gap: space.sm,
    marginTop: space.lg,
  },
});

function HomePage() {
  const navigate = useNavigate();
  const { hydrated, onboarded, settings, recipes, lastBrew, toggleFavorite } = useAppStore();
  const { showToast } = useToast();
  const [method, setMethod] = useState<BrewMethodId>("v60");
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [dose, setDose] = useState(METHODS.v60.defaultCoffeeG);
  const [ratio, setRatio] = useState(METHODS.v60.defaultRatio);
  const [customOpen, setCustomOpen] = useState(false);
  const [customRatio, setCustomRatio] = useState(METHODS.v60.defaultRatio);
  const appliedDefaultRatio = useRef(false);

  useEffect(() => {
    if (hydrated && !onboarded) {
      void navigate({ to: "/onboarding", replace: true });
    }
  }, [hydrated, onboarded, navigate]);

  useEffect(() => {
    if (!hydrated || appliedDefaultRatio.current) return;
    appliedDefaultRatio.current = true;
    const preferred = Math.min(20, Math.max(8, settings.defaultRatio));
    setRatio(preferred);
    setCustomRatio(preferred);
  }, [hydrated, settings.defaultRatio]);

  const methodRecipes = recipes.filter((recipe) => recipe.method === method);
  const activeRecipe =
    methodRecipes.find((recipe) => recipe.id === selectedRecipeId) ??
    defaultRecipeFor(methodRecipes, lastBrew?.recipeId) ??
    recipeByMethod(method);

  const waterMl = waterFor(dose, ratio);
  const water = formatVolumeParts(waterMl, settings.unit);
  const isPreset = PRESET_RATIOS.includes(ratio);
  const recommendations = recipes
    .filter((recipe) => recipe.id !== lastBrew?.recipeId)
    .sort((a, b) => Number(b.favorite) - Number(a.favorite))
    .slice(0, 4);

  const selectMethod = (nextMethod: BrewMethodId) => {
    const nextRecipes = recipes.filter((recipe) => recipe.method === nextMethod);
    const pick = defaultRecipeFor(nextRecipes, lastBrew?.recipeId) ?? recipeByMethod(nextMethod);
    setMethod(nextMethod);
    setSelectedRecipeId(null);
    setDose(pick.coffeeG);
    setRatio(pick.ratio);
    setCustomRatio(pick.ratio);
  };

  const selectRecipe = (recipe: Recipe) => {
    setSelectedRecipeId(recipe.id);
    setDose(recipe.coffeeG);
    setRatio(recipe.ratio);
    setCustomRatio(recipe.ratio);
  };

  const startBrew = () => {
    primeAudio();
    void navigate({
      to: "/brew/$recipeId",
      params: { recipeId: activeRecipe.id },
      search: { dose, ratio, autostart: 1 },
    });
  };

  return (
    <AppShell nav>
      <PageHeader
        eyebrow={formatHomeDate()}
        title="Selamat menyeduh"
        subtitle="Siapkan rasio, ikuti timer, catat rasanya."
        action={<Avatar name="Raka Pratama" />}
      />

      <Screen noTop>
        <section {...stylex.props(styles.quickCard)} aria-labelledby="quick-title">
          <div {...stylex.props(styles.quickTop)}>
            <div {...stylex.props(styles.quickTitleRow)}>
              <h2 id="quick-title" {...stylex.props(styles.quickTitle)}>
                Seduh cepat
              </h2>
              <p {...stylex.props(styles.quickSubtitle)}>Pilih resep, lalu hitung dosis dan air.</p>
            </div>
            <span {...stylex.props(styles.sparkBadge)} aria-hidden="true">
              <Sparkle size={18} />
            </span>
          </div>

          <div {...stylex.props(styles.methodRow)} role="group" aria-label="Pilih metode">
            {METHOD_LIST.map((item) => {
              const active = method === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectMethod(item.id)}
                  {...stylex.props(styles.method, active && styles.methodActive)}
                >
                  <MethodIcon method={item.id} size={23} />
                  <span {...stylex.props(styles.methodLabel)}>{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {methodRecipes.length > 0 ? (
            <div {...stylex.props(styles.recipeRow)} role="group" aria-label="Pilih resep">
              {methodRecipes.map((recipe) => (
                <Chip
                  key={recipe.id}
                  size="sm"
                  selected={recipe.id === activeRecipe.id}
                  onClick={() => selectRecipe(recipe)}
                  ariaLabel={`Resep ${recipe.name}${recipe.isCustom ? "" : " (bawaan)"}`}
                >
                  {recipe.isCustom ? recipe.name : `${recipe.name} · Dasar`}
                </Chip>
              ))}
            </div>
          ) : null}

          <div {...stylex.props(styles.form)}>
            <NumberField
              label="Dosis kopi"
              value={dose}
              onChange={setDose}
              min={5}
              max={100}
              step={1}
              suffix="g"
              hint="5–100 g"
              ariaLabel="Dosis kopi dalam gram"
            />

            <div {...stylex.props(styles.ratioBlock)}>
              <div {...stylex.props(styles.ratioHeader)}>
                <span {...stylex.props(styles.fieldLabel)}>Rasio</span>
                <span {...stylex.props(styles.ratioHint)}>
                  {formatWeight(dose, settings.unit)} : {formatVolume(waterMl, settings.unit)}
                </span>
              </div>
              <div {...stylex.props(styles.chipRow)}>
                {PRESET_RATIOS.map((preset) => (
                  <Chip key={preset} selected={ratio === preset} onClick={() => setRatio(preset)}>
                    {formatRatio(preset)}
                  </Chip>
                ))}
                <Chip
                  selected={!isPreset}
                  icon={<Sparkle size={14} />}
                  onClick={() => {
                    setCustomRatio(ratio);
                    setCustomOpen(true);
                  }}
                >
                  {isPreset ? "Custom" : formatRatio(ratio)}
                </Chip>
              </div>
            </div>

            <div {...stylex.props(styles.output)}>
              <div {...stylex.props(styles.outputTop)}>
                <span {...stylex.props(styles.outputLabel)}>Total air</span>
                <span {...stylex.props(styles.outputIcon)} aria-hidden="true">
                  <Drop size={17} />
                </span>
              </div>
              <div {...stylex.props(styles.outputValueRow)}>
                <span {...stylex.props(styles.outputValue)}>{water.value}</span>
                <span {...stylex.props(styles.outputUnit)}>{water.unit}</span>
              </div>
              <span {...stylex.props(styles.outputEquation)}>
                {formatWeight(dose, settings.unit)} × {formatRatio(ratio)} ·{" "}
                {formatVolume(waterMl, settings.unit)} air
              </span>
            </div>

            <div {...stylex.props(styles.ctaBlock)}>
              <Button
                fullWidth
                size="lg"
                leadingIcon={<Play size={18} weight="fill" />}
                onClick={startBrew}
              >
                Mulai Seduh
              </Button>
              <span {...stylex.props(styles.ctaHint)}>
                <Timer size={14} aria-hidden="true" />
                Resep: {activeRecipe.name} · {activeRecipe.steps.length} langkah
              </span>
            </div>
          </div>
        </section>

        {lastBrew ? (
          <section {...stylex.props(styles.section)}>
            <SectionHeader title="Terakhir diseduh" actionLabel="Riwayat" actionTo="/history" />
            <Link
              to="/recipes/$recipeId"
              params={{ recipeId: lastBrew.recipeId }}
              {...stylex.props(styles.lastCard)}
            >
              <span {...stylex.props(styles.lastIcon)}>
                <MethodIcon method={lastBrew.method} size={22} />
              </span>
              <span {...stylex.props(styles.lastCopy)}>
                <span {...stylex.props(styles.lastName)}>{lastBrew.recipeName}</span>
                <span {...stylex.props(styles.lastMeta)}>
                  {lastBrew.bean} · {formatDateGroup(lastBrew.brewedAt)},{" "}
                  {formatTimeOfDay(lastBrew.brewedAt)}
                </span>
              </span>
              <span {...stylex.props(styles.lastRight)}>
                <RatingStars value={lastBrew.rating} readOnly size="sm" />
                <span {...stylex.props(styles.lastTime)}>
                  {lastBrew.rating}/5 · {formatVolume(lastBrew.waterMl, settings.unit)}
                </span>
              </span>
              <CaretRight size={17} {...stylex.props(styles.lastChevron)} aria-hidden="true" />
            </Link>
          </section>
        ) : null}

        <section {...stylex.props(styles.section)}>
          <SectionHeader
            title="Untuk dicoba"
            subtitle="Resep pilihan dari koleksi Pekat Coffee"
            actionLabel="Semua resep"
            actionTo="/recipes"
          />
          <div {...stylex.props(styles.recRow)}>
            {recommendations.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                unit={settings.unit}
                compact
                onToggleFavorite={() => {
                  toggleFavorite(recipe.id);
                  showToast(recipe.favorite ? "Dihapus dari favorit" : "Disimpan ke favorit");
                }}
              />
            ))}
          </div>
        </section>
      </Screen>

      <BottomSheet
        open={customOpen}
        onClose={() => setCustomOpen(false)}
        title="Atur rasio"
        description="Rasio menentukan total air dari dosis kopi."
        footer={
          <Button
            fullWidth
            onClick={() => {
              setRatio(customRatio);
              setCustomOpen(false);
            }}
          >
            Gunakan {formatRatio(customRatio)}
          </Button>
        }
      >
        <div {...stylex.props(styles.sheetValue)}>
          <span {...stylex.props(styles.sheetRatio)}>{formatRatio(customRatio)}</span>
          <span {...stylex.props(styles.sheetCaption)}>
            {formatWeight(dose, settings.unit)} kopi →{" "}
            {formatVolume(waterFor(dose, customRatio), settings.unit)} air
          </span>
        </div>
        <Slider
          label="Rasio"
          min={8}
          max={20}
          step={1}
          value={customRatio}
          onChange={setCustomRatio}
          valueLabel={formatRatio(customRatio)}
        />
        <div {...stylex.props(styles.quickSheetChips)}>
          {[10, 12, 13, 14, 16, 18].map((preset) => (
            <Chip
              key={preset}
              selected={customRatio === preset}
              onClick={() => setCustomRatio(preset)}
            >
              {formatRatio(preset)}
            </Chip>
          ))}
        </div>
      </BottomSheet>
    </AppShell>
  );
}
