import {
  CalendarXIcon as CalendarX,
  CaretRightIcon as CaretRight,
  ClockIcon as Clock,
  CoffeeIcon as Coffee,
  SlidersHorizontalIcon as SlidersHorizontal,
  ThermometerIcon as Thermometer,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { PageHeader } from "#/components/layout/TopBar";
import { BottomSheet } from "#/components/ui/BottomSheet";
import { Button } from "#/components/ui/Button";
import { Chip } from "#/components/ui/Chip";
import { EmptyState } from "#/components/ui/EmptyState";
import { RatingStars } from "#/components/ui/RatingStars";
import { SegmentedControl } from "#/components/ui/SegmentedControl";
import { resolveMethod } from "#/data/methods";
import { listBrewsFn } from "#/functions/brew.functions";
import { grindComparison } from "#/lib/brew";
import type { BrewRow } from "#/lib/contract/brew";
import { primeAudio } from "#/lib/feedback";
import {
  formatBrewDate,
  formatDateGroup,
  formatDurationLong,
  formatRatio,
  formatTimeOfDay,
  formatTimer,
  formatVolume,
  isWithinPeriod,
} from "#/lib/format";
import type { BrewLog, BrewMethodId } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useAuth } from "#/providers/AuthProvider";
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

export const Route = createFileRoute("/history")({
  loader: async () => await listBrewsFn(),
  component: HistoryPage,
});

function toBrewLog(row: BrewRow): BrewLog {
  return {
    id: row.id,
    recipeId: row.recipeId,
    recipeName: row.recipeName,
    recipe: row.recipeSnapshot,
    method: row.method,
    bean: row.bean,
    coffeeG: row.coffeeG,
    waterMl: row.waterMl,
    ratio: row.ratio,
    tempC: row.tempC,
    grindRecipe: row.grindRecipe,
    grindActual: row.grindActual,
    timeRecipeSec: row.timeRecipeSec,
    timeActualSec: row.timeActualSec,
    brewedAt: row.brewedAt instanceof Date ? row.brewedAt.toISOString() : String(row.brewedAt),
    rating: row.rating,
    tasting: row.tasting,
    notes: row.notes,
  };
}

type Period = "day" | "week" | "month";

const styles = stylex.create({
  summary: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    padding: space.xs,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.xl,
    boxShadow: shadows.xs,
  },
  summaryItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2px",
    paddingBlock: space.md,
    paddingInline: space.xs,
  },
  summaryItemBorder: {
    borderLeftWidth: 1,
    borderLeftStyle: "solid",
    borderLeftColor: colors.border,
  },
  summaryValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.tight,
    letterSpacing: "-0.02em",
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  summaryLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
    color: colors.textMuted,
  },
  filterBlock: {
    marginTop: space.xl,
  },
  methodRow: {
    display: "flex",
    gap: space.sm,
    marginInline: `calc(${space.xl} * -1)`,
    paddingInline: space.xl,
    paddingBottom: space.sm,
    marginTop: space.lg,
    overflowX: "auto",
    scrollbarWidth: "none",
    "::-webkit-scrollbar": {
      display: "none",
    },
  },
  resultsRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    marginTop: space.lg,
    marginBottom: space.md,
  },
  resultsCount: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  group: {
    marginTop: space.xl,
  },
  groupLabel: {
    marginBottom: space.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: colors.textMuted,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    width: "100%",
    padding: space.md,
    textAlign: "left",
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.lg,
    boxShadow: shadows.xs,
    transitionProperty: "border-color, box-shadow, transform",
    transitionDuration: duration.base,
    ":hover": {
      borderColor: colors.borderStrong,
      boxShadow: shadows.sm,
      transform: "translateY(-1px)",
    },
    ":active": {
      transform: "scale(0.99)",
    },
  },
  itemIcon: {
    display: "grid",
    placeItems: "center",
    width: "42px",
    height: "42px",
    flexShrink: 0,
    borderRadius: radius.sm,
    backgroundColor: colors.brandSoft,
    color: colors.brand,
  },
  itemCopy: {
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
  },
  itemTop: {
    display: "flex",
    alignItems: "baseline",
    gap: space.sm,
    minWidth: 0,
  },
  itemBottom: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
    minWidth: 0,
    marginTop: "3px",
  },
  itemName: {
    display: "block",
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
  },
  itemMeta: {
    display: "block",
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
  },
  itemTime: {
    flexShrink: 0,
    fontFamily: fonts.display,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
    fontVariantNumeric: "tabular-nums",
  },
  itemChevron: {
    flexShrink: 0,
    color: colors.textMuted,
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
  detailCopy: {
    minWidth: 0,
  },
  detailName: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: colors.textPrimary,
  },
  detailMeta: {
    marginTop: "2px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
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
  ratingDate: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  sectionTitle: {
    marginTop: space.xl,
    marginBottom: space.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
  },
  compareGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: space.sm,
  },
  compareCard: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  compareLabelRow: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    color: colors.textMuted,
  },
  compareLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.label,
    textTransform: "uppercase",
  },
  compareValue: {
    fontFamily: fonts.display,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    color: colors.textPrimary,
    fontVariantNumeric: "tabular-nums",
  },
  compareRecipe: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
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
  deltaWarning: {
    backgroundColor: colors.warningSoft,
    color: colors.warning,
  },
  deltaNeutral: {
    backgroundColor: colors.surface,
    color: colors.textMuted,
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
  tastingLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    color: colors.textSecondary,
  },
  dots: {
    display: "flex",
    gap: "5px",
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
  notes: {
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.relaxed,
    color: colors.textSecondary,
  },
  sheetActions: {
    display: "flex",
    gap: space.sm,
  },
  sheetAction: {
    flex: 1,
  },
});

function HistoryPage() {
  const rows = Route.useLoaderData();
  const brews = useMemo(() => rows.map(toBrewLog), [rows]);
  const { settings, methods, methodMap } = useAppStore();
  const { session } = useAuth();
  const router = useRouter();
  const [period, setPeriod] = useState<Period>("week");
  const [method, setMethod] = useState<BrewMethodId | "all">("all");
  const [selected, setSelected] = useState<BrewLog | null>(null);

  const filtered = useMemo(
    () =>
      brews.filter((brew) => {
        if (!isWithinPeriod(brew.brewedAt, period)) return false;
        if (method !== "all" && brew.method !== method) return false;
        return true;
      }),
    [brews, period, method],
  );

  const groups = useMemo(() => {
    const map = new Map<string, { label: string; items: BrewLog[] }>();
    for (const brew of filtered) {
      const label = formatDateGroup(brew.brewedAt);
      const current = map.get(label);
      if (current) {
        current.items.push(brew);
      } else {
        map.set(label, { label, items: [brew] });
      }
    }
    return Array.from(map.values());
  }, [filtered]);

  const favoriteMethod = useMemo(() => {
    if (filtered.length === 0) return "—";
    const counts = new Map<BrewMethodId, number>();
    for (const brew of filtered) {
      counts.set(brew.method, (counts.get(brew.method) ?? 0) + 1);
    }
    let best: BrewMethodId = filtered[0].method;
    let bestCount = 0;
    for (const [id, count] of counts) {
      if (count > bestCount) {
        best = id;
        bestCount = count;
      }
    }
    return resolveMethod(methodMap, best).shortLabel;
  }, [filtered, methodMap]);

  const averageRating =
    filtered.length > 0
      ? filtered.reduce((total, brew) => total + brew.rating, 0) / filtered.length
      : 0;

  return (
    <AppShell nav>
      <PageHeader
        title="Riwayat"
        subtitle={`${brews.length} seduhan dalam jurnalmu`}
        eyebrow="Jurnal rasa"
      />
      <Screen noTop>
        <div {...stylex.props(styles.summary)}>
          <div {...stylex.props(styles.summaryItem)}>
            <span {...stylex.props(styles.summaryValue)}>{filtered.length}</span>
            <span {...stylex.props(styles.summaryLabel)}>Seduhan</span>
          </div>
          <div {...stylex.props(styles.summaryItem, styles.summaryItemBorder)}>
            <span {...stylex.props(styles.summaryValue)}>
              {averageRating > 0 ? averageRating.toFixed(1) : "—"}
            </span>
            <span {...stylex.props(styles.summaryLabel)}>Rata-rata</span>
          </div>
          <div {...stylex.props(styles.summaryItem, styles.summaryItemBorder)}>
            <span {...stylex.props(styles.summaryValue)}>{favoriteMethod}</span>
            <span {...stylex.props(styles.summaryLabel)}>Favorit</span>
          </div>
        </div>

        <div {...stylex.props(styles.filterBlock)}>
          <SegmentedControl<Period>
            options={[
              { value: "day", label: "Hari" },
              { value: "week", label: "Minggu" },
              { value: "month", label: "Bulan" },
            ]}
            value={period}
            onChange={setPeriod}
            ariaLabel="Filter periode riwayat"
          />

          <div {...stylex.props(styles.methodRow)} role="group" aria-label="Filter metode">
            <Chip selected={method === "all"} onClick={() => setMethod("all")}>
              Semua
            </Chip>
            {methods.map((item) => (
              <Chip
                key={item.id}
                selected={method === item.id}
                icon={<MethodIcon method={item.id} size={15} />}
                onClick={() => setMethod(item.id)}
              >
                {item.shortLabel}
              </Chip>
            ))}
          </div>
        </div>

        <div {...stylex.props(styles.resultsRow)}>
          <span {...stylex.props(styles.resultsCount)}>{filtered.length} catatan ditemukan</span>
          {filtered.length > 0 ? (
            <span {...stylex.props(styles.resultsCount)}>
              {formatDurationLong(filtered.reduce((total, brew) => total + brew.timeActualSec, 0))}{" "}
              total
            </span>
          ) : null}
        </div>

        {groups.length > 0 ? (
          groups.map((group) => (
            <section key={group.label} {...stylex.props(styles.group)}>
              <h2 {...stylex.props(styles.groupLabel)}>{group.label}</h2>
              <div {...stylex.props(styles.list)}>
                {group.items.map((brew) => (
                  <button
                    key={brew.id}
                    type="button"
                    onClick={() => setSelected(brew)}
                    {...stylex.props(styles.item)}
                  >
                    <span {...stylex.props(styles.itemIcon)}>
                      <MethodIcon method={brew.method} size={21} />
                    </span>
                    <span {...stylex.props(styles.itemCopy)}>
                      <span {...stylex.props(styles.itemTop)}>
                        <span {...stylex.props(styles.itemName)}>{brew.recipeName}</span>
                        <span {...stylex.props(styles.itemTime)}>
                          {formatTimer(brew.timeActualSec)}
                        </span>
                      </span>
                      <span {...stylex.props(styles.itemBottom)}>
                        <span {...stylex.props(styles.itemMeta)}>
                          {resolveMethod(methodMap, brew.method).shortLabel} ·{" "}
                          {formatRatio(brew.ratio)} · {formatVolume(brew.waterMl, settings.unit)}
                        </span>
                        <RatingStars value={brew.rating} readOnly size="sm" />
                      </span>
                    </span>
                    <CaretRight
                      size={16}
                      {...stylex.props(styles.itemChevron)}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </section>
          ))
        ) : (
          <EmptyState
            icon={<CalendarX size={28} />}
            title={session ? "Belum ada seduhan" : "Masuk untuk lihat riwayat"}
            description={
              session
                ? "Belum ada catatan pada periode dan metode ini. Coba filter lain atau mulai seduhan baru."
                : "Riwayat seduhan tersimpan di akunmu. Masuk untuk melihat catatan seduhan."
            }
            action={
              session ? undefined : (
                <Button
                  variant="secondary"
                  onClick={() => void router.navigate({ to: "/profile" })}
                >
                  Masuk
                </Button>
              )
            }
          />
        )}
      </Screen>

      <BrewDetailSheet brew={selected} onClose={() => setSelected(null)} />
    </AppShell>
  );
}

function BrewDetailSheet({ brew, onClose }: { brew: BrewLog | null; onClose: () => void }) {
  const navigate = useNavigate();
  const { settings, methodMap } = useAppStore();

  if (!brew) {
    return (
      <BottomSheet open={false} onClose={onClose}>
        <div />
      </BottomSheet>
    );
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
      open={Boolean(brew)}
      onClose={onClose}
      title="Detail seduhan"
      description={formatBrewDate(brew.brewedAt)}
      footer={
        <div {...stylex.props(styles.sheetActions)}>
          <div {...stylex.props(styles.sheetAction)}>
            <Button
              fullWidth
              variant="secondary"
              onClick={() => {
                onClose();
                void navigate({
                  to: "/recipes/$recipeId",
                  params: { recipeId: brew.recipeId },
                });
              }}
            >
              Buka resep
            </Button>
          </div>
          <div {...stylex.props(styles.sheetAction)}>
            <Button
              fullWidth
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
                  },
                });
              }}
            >
              Seduh lagi
            </Button>
          </div>
        </div>
      }
    >
      <div {...stylex.props(styles.detailHero)}>
        <span {...stylex.props(styles.detailIcon)}>
          <MethodIcon method={brew.method} size={24} />
        </span>
        <div {...stylex.props(styles.detailCopy)}>
          <div {...stylex.props(styles.detailName)}>{brew.recipeName}</div>
          <div {...stylex.props(styles.detailMeta)}>
            {method.label} · {brew.bean}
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
            <Clock size={13} />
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
            <SlidersHorizontal size={13} />
            <span {...stylex.props(styles.compareLabel)}>Gilingan</span>
          </span>
          <span {...stylex.props(styles.compareValue)}>{brew.grindActual}</span>
          <span {...stylex.props(styles.compareRecipe)}>Resep {brew.grindRecipe}</span>
          <span {...stylex.props(styles.delta, grindTone)}>{comparison}</span>
        </div>

        <div {...stylex.props(styles.compareCard)}>
          <span {...stylex.props(styles.compareLabelRow)}>
            <Coffee size={13} />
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
            <Thermometer size={13} />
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
