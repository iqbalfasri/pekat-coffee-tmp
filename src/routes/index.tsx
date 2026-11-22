import {
  ArrowCounterClockwiseIcon as Repeat,
  CaretRightIcon as CaretRight,
  DropIcon as Drop,
  PlayIcon as Play,
  PlusIcon as Plus,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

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
import { METHODS, resolveMethod } from "#/data/methods";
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
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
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
  quickSummary: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    padding: space.md,
    width: "100%",
    textAlign: "start",
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    backgroundColor: colors.surfaceMuted,
    transitionProperty: "border-color, transform",
    transitionDuration: duration.fast,
    ":hover": {
      borderColor: colors.borderStrong,
    },
    ":active": {
      transform: "scale(0.99)",
    },
  },
  quickSummaryIcon: {
    display: "grid",
    placeItems: "center",
    width: "44px",
    height: "44px",
    flexShrink: 0,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  quickSummaryCopy: {
    flex: 1,
    minWidth: 0,
  },
  quickSummaryName: {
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
  quickSummaryMeta: {
    display: "block",
    marginTop: "2px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  quickSummaryChevron: {
    flexShrink: 0,
    color: colors.textMuted,
  },
  ratioBlock: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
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
  quickEmpty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: space.md,
    padding: space.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surfaceMuted,
  },
  quickEmptyIcon: {
    display: "grid",
    placeItems: "center",
    width: "46px",
    height: "46px",
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  quickEmptyTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
    textAlign: "center",
  },
  quickEmptyCopy: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
    textAlign: "center",
  },
  repeatRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    minHeight: "44px",
    maxWidth: "100%",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textSecondary,
    transitionProperty: "color",
    transitionDuration: duration.fast,
    ":hover": {
      color: colors.brand,
    },
  },
  repeatLabel: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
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
  sheetForm: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
    paddingTop: space.md,
  },
  sheetEmpty: {
    paddingTop: space.md,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  ratioCaption: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textMuted,
  },
});

function HomePage() {
  const navigate = useNavigate();
  const { hydrated, onboarded, settings, recipes, lastBrew, methods, methodMap, toggleFavorite } =
    useAppStore();
  const { showToast } = useToast();
  const [method, setMethod] = useState<BrewMethodId>("v60");
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [dose, setDose] = useState(METHODS.v60.defaultCoffeeG);
  const [ratio, setRatio] = useState(METHODS.v60.defaultRatio);
  const [sheetOpen, setSheetOpen] = useState(false);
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
  }, [hydrated, settings.defaultRatio]);

  const methodRecipes = recipes.filter((recipe) => recipe.method === method);
  const methodMeta = resolveMethod(methodMap, method);
  const activeRecipe =
    methodRecipes.find((recipe) => recipe.id === selectedRecipeId) ??
    defaultRecipeFor(methodRecipes, lastBrew?.recipeId);

  const waterMl = waterFor(dose, ratio);
  const water = formatVolumeParts(waterMl, settings.unit);
  const recommendations = recipes
    .filter((recipe) => recipe.id !== lastBrew?.recipeId)
    .sort((a, b) => Number(b.favorite) - Number(a.favorite))
    .slice(0, 4);

  const selectMethod = (nextMethod: BrewMethodId) => {
    const nextRecipes = recipes.filter((recipe) => recipe.method === nextMethod);
    const pick = defaultRecipeFor(nextRecipes, lastBrew?.recipeId);
    const meta = resolveMethod(methodMap, nextMethod);
    setMethod(nextMethod);
    setSelectedRecipeId(null);
    setDose(pick?.coffeeG ?? meta.defaultCoffeeG);
    setRatio(pick?.ratio ?? meta.defaultRatio);
  };

  const selectRecipe = (recipe: Recipe) => {
    setSelectedRecipeId(recipe.id);
    setDose(recipe.coffeeG);
    setRatio(recipe.ratio);
  };

  const startBrew = () => {
    if (!activeRecipe) return;
    primeAudio();
    void navigate({
      to: "/brew/$recipeId",
      params: { recipeId: activeRecipe.id },
      search: { dose, ratio, autostart: 1 },
    });
  };

  const repeatLastBrew = () => {
    if (!lastBrew) return;
    primeAudio();
    void navigate({
      to: "/brew/$recipeId",
      params: { recipeId: lastBrew.recipeId },
      search: { dose: lastBrew.coffeeG, ratio: lastBrew.ratio, autostart: 1 },
    });
  };

  return (
    <AppShell nav>
      <PageHeader
        eyebrow={formatHomeDate()}
        title="Selamat menyeduh"
        subtitle="Siapkan rasio, ikuti timer, catat rasanya."
      />

      <Screen noTop>
        <section {...stylex.props(styles.quickCard)} aria-labelledby="quick-title">
          <div {...stylex.props(styles.quickTop)}>
            <h2 id="quick-title" {...stylex.props(styles.quickTitle)}>
              Seduh cepat
            </h2>
            <p {...stylex.props(styles.quickSubtitle)}>
              Ketuk baris di bawah untuk mengganti metode, resep, dosis, atau rasio.
            </p>
          </div>

          {activeRecipe ? (
            <>
              <button
                type="button"
                {...stylex.props(styles.quickSummary)}
                onClick={() => setSheetOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={sheetOpen}
              >
                <span {...stylex.props(styles.quickSummaryIcon)} aria-hidden="true">
                  <MethodIcon method={activeRecipe.method} size={22} />
                </span>
                <span {...stylex.props(styles.quickSummaryCopy)}>
                  <span {...stylex.props(styles.quickSummaryName)}>{activeRecipe.name}</span>
                  <span {...stylex.props(styles.quickSummaryMeta)}>
                    {formatWeight(dose, settings.unit)} · {formatRatio(ratio)}
                  </span>
                </span>
                <CaretRight
                  size={17}
                  {...stylex.props(styles.quickSummaryChevron)}
                  aria-hidden="true"
                />
              </button>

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
                {lastBrew ? (
                  <button
                    type="button"
                    {...stylex.props(styles.repeatRow)}
                    onClick={repeatLastBrew}
                  >
                    <Repeat size={14} aria-hidden="true" />
                    <span {...stylex.props(styles.repeatLabel)}>
                      Ulangi terakhir: {lastBrew.recipeName} ·{" "}
                      {formatWeight(lastBrew.coffeeG, settings.unit)} ·{" "}
                      {formatRatio(lastBrew.ratio)}
                    </span>
                  </button>
                ) : null}
              </div>
            </>
          ) : (
            <div {...stylex.props(styles.quickEmpty)}>
              <span {...stylex.props(styles.quickEmptyIcon)} aria-hidden="true">
                <MethodIcon method={method} size={22} />
              </span>
              <span {...stylex.props(styles.quickEmptyTitle)}>
                Belum ada resep {methodMeta.shortLabel}
              </span>
              <p {...stylex.props(styles.quickEmptyCopy)}>
                Buat resep pertama untuk metode ini, atau pilih metode lain yang sudah punya resep.
              </p>
              <div {...stylex.props(styles.ctaBlock)}>
                <Button
                  fullWidth
                  leadingIcon={<Plus size={18} weight="bold" />}
                  onClick={() => void navigate({ to: "/recipes/new" })}
                >
                  Buat resep
                </Button>
                <button
                  type="button"
                  {...stylex.props(styles.repeatRow)}
                  onClick={() => setSheetOpen(true)}
                  aria-haspopup="dialog"
                  aria-expanded={sheetOpen}
                >
                  Pilih metode lain
                </button>
              </div>
            </div>
          )}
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
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Atur seduhan"
        description="Metode, resep, dosis, dan rasio sebelum mulai."
        footer={
          activeRecipe ? (
            <Button
              fullWidth
              size="lg"
              leadingIcon={<Play size={18} weight="fill" />}
              onClick={startBrew}
            >
              Mulai Seduh
            </Button>
          ) : undefined
        }
      >
        <div {...stylex.props(styles.methodRow)} role="group" aria-label="Pilih metode">
          {methods.map((item) => {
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

        {activeRecipe ? (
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
        ) : (
          <p {...stylex.props(styles.sheetEmpty)}>
            Belum ada resep {methodMeta.shortLabel}. Buat resep dulu di koleksi, atau pilih metode
            lain di atas.
          </p>
        )}

        {activeRecipe ? (
          <div {...stylex.props(styles.sheetForm)}>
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
              <div {...stylex.props(styles.chipRow)}>
                {PRESET_RATIOS.map((preset) => (
                  <Chip key={preset} selected={ratio === preset} onClick={() => setRatio(preset)}>
                    {formatRatio(preset)}
                  </Chip>
                ))}
              </div>
              <Slider
                label="Rasio"
                min={5}
                max={25}
                step={1}
                value={ratio}
                onChange={setRatio}
                valueLabel={formatRatio(ratio)}
              />
              <span {...stylex.props(styles.ratioCaption)}>
                {formatWeight(dose, settings.unit)} kopi → {formatVolume(waterMl, settings.unit)}{" "}
                air
              </span>
            </div>
          </div>
        ) : null}
      </BottomSheet>
    </AppShell>
  );
}
