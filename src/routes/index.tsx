/*
THESIS: Home opens on the next brew as a spec sheet — six measured cells,
one amber start — refusing the generic method-card list and decorative
timelines.
OWN-WORLD: One graph-paper field edge to edge; shared hairline cells,
squared corners, no shadow cards. Scale carries hierarchy; tabular
figures only where data is measured. One amber signal, app-wide.
STORY: Read the next brew's numbers at a glance, start the guided timer
in one tap, browse methods as diagram cells.
FIRST VIEWPORT: Greeting and date, giant recipe name, spec grid
(Biji · Dosis · Air · Rasio · Suhu · Giling), full-width Mulai Seduh
with total time. Method cells begin below.
FORM: Diagram Alur Seduh, user-pinned revision v2 — seed 6869cd9a;
palette promoted app-wide through global CSS vars.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
*/
import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { AppShell } from "#/components/layout/AppShell";
import { RecipeCard } from "#/components/recipe/RecipeCard";
import { RatingStars } from "#/components/ui/RatingStars";
import { resolveMethod } from "#/data/methods";
import { getRecipesFn } from "#/functions/recipe.functions";
import { useToggleFavorite } from "#/hooks/useToggleFavorite";
import { ICON_SIZE } from "#/lib/constant";
import {
  formatDateGroup,
  formatDurationCompact,
  formatHomeDate,
  formatRatio,
  formatTimeOfDay,
  formatTimer,
  formatVolume,
  formatWeight,
  greetingForHour,
} from "#/lib/format";
import { toRecipe } from "#/lib/recipe";
import type { Recipe } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { glass } from "#/styles/glass.stylex";
import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  homeColors,
  letterSpacings,
  lineHeights,
  radius,
  space,
} from "#/styles/tokens.stylex";

export const Route = createFileRoute("/")({
  component: HomePage,
  loader: async () => await getRecipesFn(),
});

const MONO = "'JetBrains Mono', ui-monospace, monospace";

const styles = stylex.create({
  root: {
    minHeight: "100dvh",
    backgroundColor: homeColors.canvas,
    backgroundImage: `linear-gradient(${homeColors.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${homeColors.gridLine} 1px, transparent 1px)`,
    backgroundSize: "24px 24px",
    color: homeColors.ink,
    "::selection": {
      backgroundColor: homeColors.signal,
      color: homeColors.onSignal,
    },
  },
  header: {
    paddingInline: space.xl,
    paddingTop: "max(20px, env(safe-area-inset-top))",
    paddingBottom: space.sm,
  },
  greeting: {
    margin: 0,
    fontFamily: fonts.display,
    fontSize: fontSizes.title,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    letterSpacing: letterSpacings.heading,
    color: homeColors.ink,
  },
  dateLine: {
    margin: 0,
    marginTop: space.xxs,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: homeColors.muted,
  },
  content: {
    paddingInline: space.xl,
    paddingTop: space.lg,
    paddingBottom: space["5xl"],
  },
  hero: {
    padding: space.xl,
    paddingBottom: space.lg,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: homeColors.hairline,
  },
  heroName: {
    margin: 0,
    fontFamily: fonts.display,
    fontSize: fontSizes.displaySm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    letterSpacing: letterSpacings.display,
    color: homeColors.ink,
    textWrap: "balance",
  },
  heroMeta: {
    margin: 0,
    marginTop: space.xs,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    lineHeight: lineHeights.body,
    color: homeColors.muted,
    fontVariantNumeric: "tabular-nums",
  },
  specGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "1px",
    marginTop: space.xl,
    backgroundColor: homeColors.hairline,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: homeColors.hairline,
  },
  specCell: {
    minWidth: 0,
    padding: space.md,
    backgroundColor: homeColors.canvas,
  },
  specLabel: {
    display: "block",
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacings.overline,
    textTransform: "uppercase",
    color: homeColors.muted,
  },
  specValue: {
    display: "block",
    overflow: "hidden",
    marginTop: space.xxs,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.snug,
    color: homeColors.ink,
    fontVariantNumeric: "tabular-nums",
  },
  lastMeta: {
    display: "flex",
    alignItems: "center",
    gap: space.sm,
    marginTop: space.md,
  },
  lastMetaText: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    color: homeColors.muted,
    fontVariantNumeric: "tabular-nums",
  },
  cta: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: space.sm,
    width: "100%",
    height: "56px",
    marginTop: space.xl,
    backgroundColor: homeColors.signal,
    color: homeColors.onSignal,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodyLg,
    fontWeight: fontWeights.semibold,
    textDecoration: "none",
    transitionProperty: "transform, filter",
    transitionDuration: duration.fast,
    ":hover": {
      filter: "brightness(1.07)",
    },
    ":active": {
      transform: "scale(0.99)",
    },
  },
  ctaTime: {
    fontVariantNumeric: "tabular-nums",
  },
  heroLinks: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    marginTop: space.md,
  },
  textLink: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "44px",
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: homeColors.ink,
    textDecorationLine: "underline",
    textUnderlineOffset: "3px",
    textDecorationColor: homeColors.hairline,
  },
  section: {
    marginTop: space["5xl"],
  },
  sectionHead: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: space.md,
    marginBottom: space.lg,
  },
  sectionTitle: {
    margin: 0,
    fontFamily: fonts.display,
    fontSize: fontSizes.titleSm,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    letterSpacing: letterSpacings.heading,
    color: homeColors.ink,
  },
  sectionAction: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "44px",
    flexShrink: 0,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    color: homeColors.signal,
    textDecoration: "none",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1px",
    margin: 0,
    padding: 0,
    listStyle: "none",
    backgroundColor: homeColors.hairline,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: homeColors.hairline,
  },
  tile: {
    display: "flex",
    flexDirection: "column",
    minHeight: "112px",
    minWidth: 0,
    padding: space.lg,
    backgroundColor: homeColors.canvas,
    color: homeColors.ink,
    textDecoration: "none",
    transitionProperty: "background-color",
    transitionDuration: duration.base,
    ":hover": {
      backgroundColor: homeColors.field,
    },
    ":active": {
      transform: "scale(0.99)",
    },
  },
  gridFull: {
    gridColumn: "1 / -1",
  },
  tileIcon: {
    color: homeColors.ink,
  },
  tileName: {
    marginTop: space.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.heading,
    color: homeColors.ink,
  },
  tileNameEmpty: {
    color: homeColors.muted,
  },
  tileDesc: {
    display: "-webkit-box",
    overflow: "hidden",
    marginTop: space.xxs,
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 2,
    fontFamily: fonts.ui,
    fontSize: fontSizes.caption,
    lineHeight: lineHeights.snug,
    color: homeColors.muted,
  },
  tileMeta: {
    marginTop: "auto",
    paddingTop: space.sm,
    fontFamily: MONO,
    fontSize: fontSizes.caption,
    color: homeColors.muted,
    fontVariantNumeric: "tabular-nums",
  },
  rowList: {
    display: "flex",
    flexDirection: "column",
    paddingInline: space.md,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: "hidden",
  },
});

function HomePage() {
  const navigate = useNavigate();
  const { hydrated, onboarded, settings, lastBrew, methods, methodMap } = useAppStore();
  const toggleFavorite = useToggleFavorite();
  const rows = Route.useLoaderData();
  const recipes = useMemo(() => rows.map(toRecipe), [rows]);

  const methodStats = useMemo(() => {
    const counts = new Map<string, number>();
    const durations = new Map<string, number>();
    for (const recipe of recipes) {
      counts.set(recipe.method, (counts.get(recipe.method) ?? 0) + 1);
      if (!durations.has(recipe.method) && recipe.totalSec > 0) {
        durations.set(recipe.method, recipe.totalSec);
      }
    }
    return { counts, durations };
  }, [recipes]);

  const heroRecipe: Recipe | null = useMemo(() => {
    if (lastBrew) {
      const current = recipes.find((recipe) => recipe.id === lastBrew.recipeId);
      if (current) return current;
    }
    // Fallback hero must be brewable: skip incomplete recipes with no dose or no steps.
    const brewable = recipes.filter((recipe) => recipe.coffeeG > 0 && recipe.totalSec > 0);
    return [...brewable].sort((a, b) => Number(b.favorite) - Number(a.favorite))[0] ?? null;
  }, [recipes, lastBrew]);

  const heroIsLast = Boolean(lastBrew && heroRecipe && lastBrew.recipeId === heroRecipe.id);

  const recommendations = useMemo(
    () =>
      recipes
        .filter(
          (recipe) => recipe.id !== heroRecipe?.id && recipe.coffeeG > 0 && recipe.totalSec > 0,
        )
        .sort((a, b) => Number(b.favorite) - Number(a.favorite))
        .slice(0, 4),
    [recipes, heroRecipe?.id],
  );

  useEffect(() => {
    if (hydrated && !onboarded) {
      void navigate({ to: "/onboarding", replace: true });
    }
  }, [hydrated, onboarded, navigate]);

  const heroMethod = heroRecipe ? resolveMethod(methodMap, heroRecipe.method) : null;
  const heroSpecs = heroRecipe
    ? [
        { label: "Biji", value: heroRecipe.bean || heroRecipe.origin || "—" },
        { label: "Dosis", value: formatWeight(heroRecipe.coffeeG, settings.unit) },
        { label: "Air", value: formatVolume(heroRecipe.waterMl, settings.unit) },
        { label: "Rasio", value: formatRatio(heroRecipe.ratio) },
        { label: "Suhu", value: `${heroRecipe.tempC}°C` },
        { label: "Giling", value: heroRecipe.grind || "—" },
      ]
    : [];

  return (
    <AppShell nav>
      <div {...stylex.props(styles.root)}>
        <header {...stylex.props(styles.header)}>
          <h1 {...stylex.props(styles.greeting)}>{greetingForHour()}</h1>
          <p {...stylex.props(styles.dateLine)}>{formatHomeDate()}</p>
        </header>

        <div {...stylex.props(styles.content)}>
          {heroRecipe ? (
            <section {...stylex.props(styles.hero)} aria-label="Seduhan berikutnya">
              <h2 {...stylex.props(styles.heroName)}>{heroRecipe.name}</h2>
              {heroMethod ? <p {...stylex.props(styles.heroMeta)}>{heroMethod.label}</p> : null}

              <div {...stylex.props(styles.specGrid)} aria-label="Spesifikasi seduhan">
                {heroSpecs.map((spec) => (
                  <div key={spec.label} {...stylex.props(styles.specCell)}>
                    <span {...stylex.props(styles.specLabel)}>{spec.label}</span>
                    <span {...stylex.props(styles.specValue)}>{spec.value}</span>
                  </div>
                ))}
              </div>

              {heroIsLast && lastBrew ? (
                <div {...stylex.props(styles.lastMeta)}>
                  <RatingStars value={lastBrew.rating} readOnly size="sm" />
                  <span {...stylex.props(styles.lastMetaText)}>
                    {formatDateGroup(lastBrew.brewedAt)} · {formatTimeOfDay(lastBrew.brewedAt)}
                  </span>
                </div>
              ) : null}

              <Link
                to="/brew/$recipeId"
                params={{ recipeId: heroRecipe.id }}
                search={{
                  dose: heroRecipe.coffeeG,
                  ratio: heroRecipe.ratio,
                  autostart: 1,
                  beanId: heroRecipe.beanId ?? undefined,
                  bean: heroRecipe.bean,
                }}
                {...stylex.props(styles.cta)}
              >
                Mulai Seduh
                <span {...stylex.props(styles.ctaTime)}>· {formatTimer(heroRecipe.totalSec)}</span>
                <ArrowRight size={ICON_SIZE.mdPlus} weight="bold" aria-hidden="true" />
              </Link>

              <div {...stylex.props(styles.heroLinks)}>
                <Link
                  to="/recipes/$recipeId"
                  params={{ recipeId: heroRecipe.id }}
                  {...stylex.props(styles.textLink)}
                >
                  Resep lengkap
                </Link>
                {heroIsLast ? (
                  <Link to="/history" {...stylex.props(styles.textLink)}>
                    Riwayat seduh
                  </Link>
                ) : null}
              </div>
            </section>
          ) : (
            <section {...stylex.props(styles.hero)} aria-label="Mulai seduh pertama">
              <h2 {...stylex.props(styles.heroName)}>Belum ada resep</h2>
              <p {...stylex.props(styles.heroMeta)}>
                Buat resep pertamamu — timer Pekat akan memandu tiap tahap sampai selesai.
              </p>
              <Link to="/recipes/new" {...stylex.props(styles.cta)}>
                Buat resep pertama
                <ArrowRight size={ICON_SIZE.mdPlus} weight="bold" aria-hidden="true" />
              </Link>
            </section>
          )}

          <section {...stylex.props(styles.section)}>
            <div {...stylex.props(styles.sectionHead)}>
              <h2 {...stylex.props(styles.sectionTitle)}>Metode seduh</h2>
              <Link to="/recipes" {...stylex.props(styles.sectionAction)}>
                Semua resep
              </Link>
            </div>
            <ul {...stylex.props(styles.grid)}>
              {methods.map((item, index) => {
                const count = methodStats.counts.get(item.id) ?? 0;
                const durationSec = methodStats.durations.get(item.id);
                const isOrphanCell = index === methods.length - 1 && methods.length % 2 === 1;
                return (
                  <li key={item.id} {...stylex.props(isOrphanCell && styles.gridFull)}>
                    <Link to="/recipes" search={{ method: item.id }} {...stylex.props(styles.tile)}>
                      <span {...stylex.props(styles.tileIcon)} aria-hidden="true">
                        <MethodIcon method={item.id} size={ICON_SIZE.xlPlus} />
                      </span>
                      <span {...stylex.props(styles.tileName, count === 0 && styles.tileNameEmpty)}>
                        {item.label}
                      </span>
                      {item.description ? (
                        <span {...stylex.props(styles.tileDesc)}>{item.description}</span>
                      ) : null}
                      <span {...stylex.props(styles.tileMeta)}>
                        {count > 0
                          ? `${count} resep${durationSec ? ` · ${formatDurationCompact(durationSec)}` : ""}`
                          : "Belum ada resep"}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          {recommendations.length > 0 ? (
            <section {...stylex.props(styles.section)}>
              <div {...stylex.props(styles.sectionHead)}>
                <h2 {...stylex.props(styles.sectionTitle)}>Untuk dicoba</h2>
                <Link to="/recipes" {...stylex.props(styles.sectionAction)}>
                  Semua resep
                </Link>
              </div>
              <div {...stylex.props(styles.rowList, glass.panel)}>
                {recommendations.map((recipe) => (
                  <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                    unit={settings.unit}
                    onToggleFavorite={() => {
                      void toggleFavorite(recipe);
                    }}
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </AppShell>
  );
}
