import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Heading } from "@astryxdesign/core/Heading";
import { IconButton } from "@astryxdesign/core/IconButton";
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  ClockIcon as Clock,
  CoffeeIcon as Coffee,
  DropIcon as Drop,
  GaugeIcon as Gauge,
  HeartIcon as Heart,
  PlayIcon as Play,
  SlidersHorizontalIcon as SlidersHorizontal,
  ThermometerIcon as Thermometer,
  TrashIcon as Trash,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import {
  Outlet,
  createFileRoute,
  useMatchRoute,
  useNavigate,
  useRouter,
} from "@tanstack/react-router";
import { useState } from "react";

import { BeanPicker } from "#/components/bean/BeanPicker";
import { MethodIcon } from "#/components/brand/MethodIcon";
import { StepTimeline } from "#/components/brew/StepTimeline";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { BackHeader } from "#/components/layout/TopBar";
import { Chip } from "#/components/ui/Chip";
import { MetricCard } from "#/components/ui/MetricCard";
import { NumberField } from "#/components/ui/NumberField";
import { SectionHeader } from "#/components/ui/SectionHeader";
import { resolveMethod } from "#/data/methods";
import { createRecipeFn, deleteRecipeFn, getRecipeFn } from "#/functions/recipe.functions";
import { useToggleFavorite } from "#/hooks/useToggleFavorite";
import { withQuickBrew } from "#/lib/brew";
import { ICON_SIZE } from "#/lib/constant";
import type { BeanRow } from "#/lib/contract/bean";
import { primeAudio } from "#/lib/feedback";
import {
  formatDurationCompact,
  formatDurationLong,
  formatRatio,
  formatVolumeParts,
} from "#/lib/format";
import { toRecipe, toRecipeInput } from "#/lib/recipe";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";
import { glass } from "#/styles/glass.stylex";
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
  zIndex,
} from "#/styles/tokens.stylex";

export const Route = createFileRoute("/recipes/$recipeId")({
  component: RecipeDetailPage,
  loader: async ({ params }) => await getRecipeFn({ data: { id: params.recipeId } }),
});

const styles = stylex.create({
  hero: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
    paddingTop: space.sm,
  },
  badgeRow: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: space.sm,
  },
  methodBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    paddingBlock: "6px",
    paddingInline: space.sm,
    borderRadius: radius.full,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
  },
  title: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.heading,
    fontWeight: fontWeights.semibold,
    lineHeight: 1.12,
    letterSpacing: "-0.025em",
    color: colors.textPrimary,
  },
  description: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    lineHeight: lineHeights.relaxed,
    color: colors.textSecondary,
  },
  notes: {
    display: "flex",
    flexWrap: "wrap",
    gap: space.sm,
  },
  section: {
    marginTop: space["3xl"],
  },
  doseBody: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
  },
  waterPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    padding: space.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.brandSoft,
  },
  waterTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
  },
  waterLabel: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.brand,
  },
  waterRatio: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.brand,
  },
  waterValueRow: {
    display: "flex",
    alignItems: "baseline",
    gap: "6px",
    marginTop: "2px",
  },
  waterValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.displaySm,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.none,
    letterSpacing: "-0.04em",
    color: colors.brand,
    fontVariantNumeric: "tabular-nums",
  },
  waterUnit: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.medium,
    color: colors.brand,
  },
  waterEquation: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textSecondary,
  },
  doseFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
    flexWrap: "wrap",
  },
  doseNote: {
    flex: "1 1 180px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  resetButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    flexShrink: 0,
    minHeight: "32px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.brand,
    transitionProperty: "color, transform",
    transitionDuration: duration.fast,
    ":hover": {
      color: colors.textPrimary,
    },
    ":active": {
      transform: "scale(0.97)",
    },
  },
  metricsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: space.sm,
  },
  stepCard: {
    marginTop: space.sm,
  },
  stepHeader: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: space.sm,
    marginBottom: space.lg,
  },
  stepTitle: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  stepTime: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  bottomSpace: {
    height: "176px",
  },
  actionBar: {
    position: "fixed",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: zIndex.nav,
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
    width: "100%",
    maxWidth: "430px",
    paddingInline: space.xl,
    paddingTop: space.md,
    paddingBottom: "calc(12px + env(safe-area-inset-bottom))",
    backgroundColor: colors.surfaceRaised,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
    boxShadow: shadows.lg,
  },
  actionRow: {
    display: "flex",
    gap: space.sm,
  },
  actionHalf: {
    flex: 1,
  },
  sheetBody: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
});

function RecipeDetailPage() {
  const { recipeId } = Route.useParams();
  const router = useRouter();
  const navigate = useNavigate();
  const matchRoute = useMatchRoute();
  const { settings, methodMap } = useAppStore();
  const { showToast } = useToast();
  const toggleFavoriteByRecipe = useToggleFavorite();
  const row = Route.useLoaderData();
  const recipe = row ? toRecipe(row) : null;
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [doseOverride, setDoseOverride] = useState<{ recipeId: string; doseG: number } | null>(
    null,
  );
  const [beanChoice, setBeanChoice] = useState<{ recipeId: string; bean: BeanRow | null } | null>(
    null,
  );

  const isEditing = matchRoute({
    to: "/recipes/$recipeId/edit",
    params: { recipeId },
    fuzzy: false,
  });

  if (isEditing) return <Outlet />;

  if (!recipe || !row) {
    return (
      <AppShell nav={false}>
        <BackHeader backTo="/recipes" title="Detail resep" />
        <Screen noTop>
          <EmptyState
            icon={<Coffee size={ICON_SIZE["3xl"]} />}
            title="Resep tidak ditemukan"
            description="Resep ini mungkin sudah dihapus atau tautannya tidak lagi valid."
            actions={
              <Button
                variant="secondary"
                label="Kembali ke koleksi"
                onClick={() => void navigate({ to: "/recipes" })}
              />
            }
          />
        </Screen>
      </AppShell>
    );
  }

  const method = resolveMethod(methodMap, recipe.method);
  const baseCoffeeG = recipe.coffeeG;
  const sessionDoseG = doseOverride?.recipeId === recipe.id ? doseOverride.doseG : baseCoffeeG;
  const updateSessionDoseG = (doseG: number) => {
    setDoseOverride({ recipeId: recipe.id, doseG });
  };
  const selectedBean = beanChoice?.recipeId === recipe.id ? beanChoice.bean : null;
  const updateSelectedBean = (bean: BeanRow | null) => {
    setBeanChoice({ recipeId: recipe.id, bean });
  };
  const isDoseAdjusted = sessionDoseG !== baseCoffeeG;
  const previewRecipe = isDoseAdjusted ? withQuickBrew(recipe, sessionDoseG, recipe.ratio) : recipe;
  const water = formatVolumeParts(previewRecipe.waterMl, settings.unit);

  const startTimer = () => {
    primeAudio();
    void navigate({
      to: "/brew/$recipeId",
      params: { recipeId: recipe.id },
      search: {
        dose: sessionDoseG,
        ratio: recipe.ratio,
        autostart: 1,
        beanId: selectedBean?.id,
        bean: selectedBean?.name,
      },
    });
  };

  const toggleFavorite = () => toggleFavoriteByRecipe(recipe);

  const duplicate = async () => {
    try {
      const copyName = `${recipe.name} (salinan)`;
      const input = toRecipeInput({ ...recipe, name: copyName }, row.method.id);
      const copy = await createRecipeFn({
        data: { ...input, favorite: false },
      });

      showToast("Resep diduplikat. Silakan sesuaikan.");
      await router.invalidate();
      void navigate({
        to: "/recipes/$recipeId/edit",
        params: { recipeId: copy.id },
      });
    } catch (error) {
      console.error("Gagal menduplikat resep:", error);
      showToast("Gagal menduplikat resep.", { variant: "danger" });
    }
  };

  const remove = async () => {
    setConfirmOpen(false);

    try {
      await deleteRecipeFn({ data: { id: recipe.id } });
      showToast("Resep dihapus. Riwayat seduhnya tetap tersimpan.");
      await router.invalidate();
      void navigate({ to: "/recipes" });
    } catch (error) {
      console.error("Gagal menghapus resep:", error);
      showToast("Gagal menghapus resep.", { variant: "danger" });
    }
  };

  return (
    <AppShell nav={false}>
      <BackHeader
        backTo="/recipes"
        title="Detail resep"
        action={
          <IconButton
            label={recipe.favorite ? "Hapus dari favorit" : "Simpan ke favorit"}
            variant={recipe.favorite ? "primary" : "secondary"}
            icon={<Heart size={ICON_SIZE.mdPlus} weight={recipe.favorite ? "fill" : "regular"} />}
            onClick={() => void toggleFavorite()}
          />
        }
      />
      <Screen noTop>
        <section {...stylex.props(styles.hero)}>
          <div {...stylex.props(styles.badgeRow)}>
            <span {...stylex.props(styles.methodBadge)}>
              <MethodIcon method={recipe.method} size={ICON_SIZE.xsPlus} />
              {method.label}
            </span>
            <Chip size="sm">{recipe.grind}</Chip>
          </div>
          <h1 {...stylex.props(styles.title)}>{recipe.name}</h1>
          <p {...stylex.props(styles.description)}>{recipe.description}</p>
          <div {...stylex.props(styles.notes)}>
            {recipe.notes.map((note) => (
              <Chip key={note} size="sm" tone="brand">
                {note}
              </Chip>
            ))}
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader
            title="Bean sesi ini"
            subtitle="Pilih bean yang kamu seduh. Resep seduhnya tetap sama."
          />
          <BeanPicker selected={selectedBean} onChange={updateSelectedBean} />
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader
            title="Atur dosis"
            subtitle="Ubah gramasi kopi; air dan target langkah ikut menyesuaikan."
          />
          <Card padding={5}>
            <div {...stylex.props(styles.doseBody)}>
              <NumberField
                label="Dosis kopi"
                value={sessionDoseG}
                onChange={updateSessionDoseG}
                min={5}
                max={100}
                step={1}
                suffix="g"
                hint={`Resep ${baseCoffeeG} g`}
                ariaLabel="Dosis kopi untuk seduhan ini dalam gram"
              />

              <div {...stylex.props(styles.waterPanel)}>
                <div {...stylex.props(styles.waterTop)}>
                  <span {...stylex.props(styles.waterLabel)}>
                    <Drop size={ICON_SIZE.xs} aria-hidden="true" />
                    Total air
                  </span>
                  <span {...stylex.props(styles.waterRatio)}>
                    Rasio {formatRatio(recipe.ratio)}
                  </span>
                </div>
                <div {...stylex.props(styles.waterValueRow)} aria-live="polite">
                  <span {...stylex.props(styles.waterValue)}>{water.value}</span>
                  <span {...stylex.props(styles.waterUnit)}>{water.unit}</span>
                </div>
                <span {...stylex.props(styles.waterEquation)}>
                  Dihitung dari {sessionDoseG} g × {formatRatio(recipe.ratio)}.
                </span>
              </div>

              <div {...stylex.props(styles.doseFooter)}>
                <span {...stylex.props(styles.doseNote)}>
                  Hanya untuk seduhan ini. Resep tetap {baseCoffeeG} g.
                </span>
                {isDoseAdjusted ? (
                  <button
                    type="button"
                    onClick={() => updateSessionDoseG(baseCoffeeG)}
                    {...stylex.props(styles.resetButton)}
                  >
                    <ArrowCounterClockwise size={ICON_SIZE.xs} aria-hidden="true" />
                    Kembalikan ke {baseCoffeeG} g
                  </button>
                ) : null}
              </div>
            </div>
          </Card>
        </section>

        <section {...stylex.props(styles.section)}>
          <div {...stylex.props(styles.metricsGrid)}>
            <MetricCard
              label="Rasio"
              value={formatRatio(recipe.ratio)}
              icon={<Gauge size={ICON_SIZE.xsPlus} />}
            />
            <MetricCard
              label="Suhu"
              value={String(recipe.tempC)}
              unit="°C"
              icon={<Thermometer size={ICON_SIZE.xsPlus} />}
            />
            <MetricCard
              label="Total waktu"
              value={formatDurationCompact(recipe.totalSec)}
              icon={<Clock size={ICON_SIZE.xsPlus} />}
            />
            <MetricCard
              label="Gilingan"
              value={recipe.grind}
              icon={<SlidersHorizontal size={ICON_SIZE.xsPlus} />}
            />
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader
            title="Alur seduh"
            subtitle={`${previewRecipe.steps.length} langkah · ${formatDurationLong(recipe.totalSec)}`}
          />
          <Card padding={5}>
            <div {...stylex.props(styles.stepHeader)}>
              <span {...stylex.props(styles.stepTitle)}>Panduan langkah demi langkah</span>
              <span {...stylex.props(styles.stepTime)}>{formatDurationLong(recipe.totalSec)}</span>
            </div>
            <StepTimeline steps={previewRecipe.steps} unit={settings.unit} />
          </Card>
        </section>

        <div {...stylex.props(styles.bottomSpace)} />
      </Screen>

      <div {...stylex.props(styles.actionBar, glass.strong)}>
        <Button
          variant="primary"
          width="100%"
          size="lg"
          icon={<Play size={ICON_SIZE.md} weight="fill" />}
          label={`Mulai Timer · ${sessionDoseG} g`}
          onClick={startTimer}
        />
        <div {...stylex.props(styles.actionRow)}>
          <div {...stylex.props(styles.actionHalf)}>
            <Button
              width="100%"
              variant="secondary"
              size="sm"
              label="Duplikat"
              onClick={duplicate}
            />
          </div>
          <div {...stylex.props(styles.actionHalf)}>
            <Button
              width="100%"
              variant="secondary"
              size="sm"
              label="Edit resep"
              onClick={() =>
                void navigate({
                  to: "/recipes/$recipeId/edit",
                  params: { recipeId: recipe.id },
                })
              }
            />
          </div>
          <div {...stylex.props(styles.actionHalf)}>
            <Button
              width="100%"
              variant="destructive"
              size="sm"
              icon={<Trash size={ICON_SIZE.sm} />}
              label="Hapus"
              onClick={() => setConfirmOpen(true)}
            />
          </div>
        </div>
      </div>

      <BottomSheet
        isOpen={confirmOpen}
        onOpenChange={(next) => {
          if (!next) setConfirmOpen(false);
        }}
        label="Hapus resep?"
      >
        <Heading level={2}>Hapus resep?</Heading>
        <p {...stylex.props(styles.sheetBody)}>
          "{recipe.name}" akan dihapus dari koleksi. Riwayat seduh yang sudah tercatat tetap aman.
        </p>
        <p {...stylex.props(styles.sheetBody)}>
          {recipe.name} · {method.label} · {formatRatio(recipe.ratio)}
        </p>
        <div {...stylex.props(styles.actionRow)}>
          <div {...stylex.props(styles.actionHalf)}>
            <Button
              width="100%"
              variant="secondary"
              label="Batal"
              onClick={() => setConfirmOpen(false)}
            />
          </div>
          <div {...stylex.props(styles.actionHalf)}>
            <Button
              width="100%"
              variant="destructive"
              icon={<Trash size={ICON_SIZE.sm} />}
              label="Hapus"
              onClick={remove}
            />
          </div>
        </div>
      </BottomSheet>
    </AppShell>
  );
}
