import { Button } from "@astryxdesign/core/Button";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { CalendarXIcon as CalendarX, CaretRightIcon as CaretRight } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { BrewDetailSheet } from "#/components/history/BrewDetailSheet";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { PageHeader } from "#/components/layout/TopBar";
import { Chip } from "#/components/ui/Chip";
import { RatingStars } from "#/components/ui/RatingStars";
import { resolveMethod } from "#/data/methods";
import { listBrewsFn } from "#/functions/brew.functions";
import { ICON_SIZE } from "#/lib/constant";
import type { BrewRow } from "#/lib/contract/brew";
import {
  formatDateGroup,
  formatDurationLong,
  formatRatio,
  formatTimer,
  formatVolume,
  isWithinPeriod,
} from "#/lib/format";
import type { BrewLog, BrewMethodId } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useAuth } from "#/providers/AuthProvider";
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
        <div {...stylex.props(styles.summary, glass.panel)}>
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
          <SegmentedControl
            label="Filter periode riwayat"
            value={period}
            onChange={(value) => setPeriod(value as Period)}
            layout="fill"
          >
            <SegmentedControlItem value="day" label="Hari" />
            <SegmentedControlItem value="week" label="Minggu" />
            <SegmentedControlItem value="month" label="Bulan" />
          </SegmentedControl>

          <div {...stylex.props(styles.methodRow)} role="group" aria-label="Filter metode">
            <Chip selected={method === "all"} onClick={() => setMethod("all")}>
              Semua
            </Chip>
            {methods.map((item) => (
              <Chip
                key={item.id}
                selected={method === item.id}
                icon={<MethodIcon method={item.id} size={ICON_SIZE.xsPlus} />}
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
                    {...stylex.props(styles.item, glass.panel)}
                  >
                    <span {...stylex.props(styles.itemIcon)}>
                      <MethodIcon method={brew.method} size={ICON_SIZE.lgPlus} />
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
                      size={ICON_SIZE.sm}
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
            icon={<CalendarX size={ICON_SIZE["3xl"]} />}
            title={session ? "Belum ada seduhan" : "Masuk untuk lihat riwayat"}
            description={
              session
                ? "Belum ada catatan pada periode dan metode ini. Coba filter lain atau mulai seduhan baru."
                : "Riwayat seduhan tersimpan di akunmu. Masuk untuk melihat catatan seduhan."
            }
            actions={
              session ? undefined : (
                <Button
                  variant="secondary"
                  label="Masuk"
                  onClick={() => void router.navigate({ to: "/profile" })}
                />
              )
            }
          />
        )}
      </Screen>

      <BrewDetailSheet brew={selected} onClose={() => setSelected(null)} />
    </AppShell>
  );
}
