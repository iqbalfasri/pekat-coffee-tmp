import {
  ClockIcon as Clock,
  CoffeeIcon as Coffee,
  DropIcon as Drop,
  GaugeIcon as Gauge,
  HeartIcon as Heart,
  PlayIcon as Play,
  ScalesIcon as Scales,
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

import { MethodIcon } from "#/components/brand/MethodIcon";
import { StepTimeline } from "#/components/brew/StepTimeline";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { BackHeader } from "#/components/layout/TopBar";
import { BottomSheet } from "#/components/ui/BottomSheet";
import { Button } from "#/components/ui/Button";
import { Card } from "#/components/ui/Card";
import { Chip } from "#/components/ui/Chip";
import { EmptyState } from "#/components/ui/EmptyState";
import { IconButton } from "#/components/ui/IconButton";
import { MetricCard } from "#/components/ui/MetricCard";
import { SectionHeader } from "#/components/ui/SectionHeader";
import { resolveMethod } from "#/data/methods";
import {
  createRecipeFn,
  deleteRecipeFn,
  getRecipeFn,
  updateRecipeFn,
} from "#/functions/recipe.functions";
import { primeAudio } from "#/lib/feedback";
import {
  formatDurationCompact,
  formatDurationLong,
  formatRatio,
  formatVolumeParts,
  formatWeightParts,
} from "#/lib/format";
import { toRecipe, toRecipeInput } from "#/lib/recipe";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  letterSpacings,
  lineHeights,
  radius,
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
  beanRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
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
    boxShadow: "0 -12px 36px rgba(43, 42, 32, 0.09)",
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
  const row = Route.useLoaderData();
  const recipe = row ? toRecipe(row) : null;
  const [confirmOpen, setConfirmOpen] = useState(false);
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
            icon={<Coffee size={28} />}
            title="Resep tidak ditemukan"
            description="Resep ini mungkin sudah dihapus atau tautannya tidak lagi valid."
            action={
              <Button variant="secondary" onClick={() => void navigate({ to: "/recipes" })}>
                Kembali ke koleksi
              </Button>
            }
          />
        </Screen>
      </AppShell>
    );
  }

  const method = resolveMethod(methodMap, recipe.method);
  const dose = formatWeightParts(recipe.coffeeG, settings.unit);
  const water = formatVolumeParts(recipe.waterMl, settings.unit);

  const startTimer = () => {
    primeAudio();
    void navigate({
      to: "/brew/$recipeId",
      params: { recipeId: recipe.id },
      search: { dose: undefined, ratio: undefined, autostart: 1 },
    });
  };

  const toggleFavorite = async () => {
    try {
      await updateRecipeFn({ data: { id: recipe.id, data: { favorite: !recipe.favorite } } });
      showToast(recipe.favorite ? "Dihapus dari favorit" : "Disimpan ke favorit");
      await router.invalidate();
    } catch (error) {
      console.error("Gagal memperbarui favorit:", error);
      showToast("Gagal memperbarui favorit.", { variant: "danger" });
    }
  };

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
            variant={recipe.favorite ? "accent" : "surface"}
            icon={<Heart size={19} weight={recipe.favorite ? "fill" : "regular"} />}
            onClick={() => void toggleFavorite()}
          />
        }
      />
      <Screen noTop>
        <section {...stylex.props(styles.hero)}>
          <div {...stylex.props(styles.badgeRow)}>
            <span {...stylex.props(styles.methodBadge)}>
              <MethodIcon method={recipe.method} size={15} />
              {method.label}
            </span>
            <Chip size="sm">{recipe.grind}</Chip>
          </div>
          <h1 {...stylex.props(styles.title)}>{recipe.name}</h1>
          {recipe.bean || recipe.origin ? (
            <span {...stylex.props(styles.beanRow)}>
              <Coffee size={15} aria-hidden="true" />
              {[recipe.bean, recipe.origin].filter(Boolean).join(" · ")}
            </span>
          ) : null}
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
          <div {...stylex.props(styles.metricsGrid)}>
            <MetricCard
              label="Dosis"
              value={dose.value}
              unit={dose.unit}
              icon={<Scales size={15} />}
            />
            <MetricCard
              label="Air"
              value={water.value}
              unit={water.unit}
              icon={<Drop size={15} />}
            />
            <MetricCard
              label="Rasio"
              value={formatRatio(recipe.ratio)}
              icon={<Gauge size={15} />}
            />
            <MetricCard
              label="Suhu"
              value={String(recipe.tempC)}
              unit="°C"
              icon={<Thermometer size={15} />}
            />
            <MetricCard
              label="Total waktu"
              value={formatDurationCompact(recipe.totalSec)}
              icon={<Clock size={15} />}
            />
            <MetricCard
              label="Gilingan"
              value={recipe.grind}
              icon={<SlidersHorizontal size={15} />}
            />
          </div>
        </section>

        <section {...stylex.props(styles.section)}>
          <SectionHeader
            title="Alur seduh"
            subtitle={`${recipe.steps.length} langkah · ${formatDurationLong(recipe.totalSec)}`}
          />
          <Card variant="default" padding="lg">
            <div {...stylex.props(styles.stepHeader)}>
              <span {...stylex.props(styles.stepTitle)}>Panduan langkah demi langkah</span>
              <span {...stylex.props(styles.stepTime)}>{formatDurationLong(recipe.totalSec)}</span>
            </div>
            <StepTimeline steps={recipe.steps} unit={settings.unit} />
          </Card>
        </section>

        <div {...stylex.props(styles.bottomSpace)} />
      </Screen>

      <div {...stylex.props(styles.actionBar)}>
        <Button
          fullWidth
          size="lg"
          leadingIcon={<Play size={18} weight="fill" />}
          onClick={startTimer}
        >
          Mulai Timer · {formatDurationCompact(recipe.totalSec)}
        </Button>
        <div {...stylex.props(styles.actionRow)}>
          <div {...stylex.props(styles.actionHalf)}>
            <Button fullWidth variant="secondary" size="sm" onClick={duplicate}>
              Duplikat
            </Button>
          </div>
          <div {...stylex.props(styles.actionHalf)}>
            <Button
              fullWidth
              variant="secondary"
              size="sm"
              onClick={() =>
                void navigate({
                  to: "/recipes/$recipeId/edit",
                  params: { recipeId: recipe.id },
                })
              }
            >
              Edit resep
            </Button>
          </div>
          <div {...stylex.props(styles.actionHalf)}>
            <Button
              fullWidth
              variant="destructive"
              size="sm"
              leadingIcon={<Trash size={16} />}
              onClick={() => setConfirmOpen(true)}
            >
              Hapus
            </Button>
          </div>
        </div>
      </div>

      <BottomSheet
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Hapus resep?"
        description={`"${recipe.name}" akan dihapus dari koleksi. Riwayat seduh yang sudah tercatat tetap aman.`}
        footer={
          <div {...stylex.props(styles.actionRow)}>
            <div {...stylex.props(styles.actionHalf)}>
              <Button fullWidth variant="secondary" onClick={() => setConfirmOpen(false)}>
                Batal
              </Button>
            </div>
            <div {...stylex.props(styles.actionHalf)}>
              <Button
                fullWidth
                variant="destructive"
                leadingIcon={<Trash size={16} />}
                onClick={remove}
              >
                Hapus
              </Button>
            </div>
          </div>
        }
      >
        <p {...stylex.props(styles.sheetBody)}>
          {recipe.name} · {method.label} · {formatRatio(recipe.ratio)}
        </p>
      </BottomSheet>
    </AppShell>
  );
}
