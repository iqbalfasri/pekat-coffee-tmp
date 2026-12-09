import { Button } from "@astryxdesign/core/Button";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { TextInput } from "@astryxdesign/core/TextInput";
import {
  HeartIcon as Heart,
  PlusIcon as Plus,
  MagnifyingGlassIcon as MagnifyingGlass,
  MagnifyingGlassMinusIcon as MagnifyingGlassMinus,
  WarningCircleIcon as WarningCircle,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link, createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { PageHeader } from "#/components/layout/TopBar";
import { RecipeCard } from "#/components/recipe/RecipeCard";
import { Chip } from "#/components/ui/Chip";
import { resolveMethod } from "#/data/methods";
import { getRecipesFn } from "#/functions/recipe.functions";
import { useToggleFavorite } from "#/hooks/useToggleFavorite";
import { ICON_SIZE } from "#/lib/constant";
import { toRecipe } from "#/lib/recipe";
import type { BrewMethodId } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { glass } from "#/styles/glass.stylex";
import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  radius,
  shadows,
  space,
} from "#/styles/tokens.stylex";

export const Route = createFileRoute("/recipes/")({
  component: RecipesPage,
  errorComponent: RecipesError,
  validateSearch: (search: Record<string, unknown>): { method?: string } => ({
    method:
      typeof search.method === "string" && search.method.length > 0 ? search.method : undefined,
  }),
  loader: async () => await getRecipesFn(),
});

const styles = stylex.create({
  searchWrap: {
    marginBottom: space.lg,
  },
  filterRow: {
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
  countRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
    marginTop: space.xl,
    marginBottom: space.md,
  },
  count: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.medium,
    color: colors.textMuted,
  },
  activeQuery: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    marginBottom: space["5xl"],
    paddingInline: space.md,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: "hidden",
  },
  fab: {
    position: "fixed",
    right: "max(20px, calc((100vw - 430px) / 2 + 20px))",
    bottom: "calc(80px + env(safe-area-inset-bottom))",
    zIndex: 30,
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    height: "52px",
    paddingInline: space.xl,
    borderRadius: radius.md,
    backgroundColor: colors.accent,
    color: colors.onAccent,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.accent,
    boxShadow: shadows.lg,
    fontFamily: fonts.ui,
    fontSize: fontSizes.bodySm,
    fontWeight: fontWeights.semibold,
    transitionProperty: "background-color, transform",
    transitionDuration: duration.fast,
    ":hover": {
      backgroundColor: colors.accentHover,
    },
    ":active": {
      transform: "scale(0.96)",
    },
  },
});

function RecipesError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const message =
    error instanceof Error && error.message
      ? error.message
      : "Terjadi kesalahan saat memuat resep.";

  const retry = () => {
    reset?.();
    void router.invalidate();
  };

  return (
    <AppShell nav>
      <PageHeader title="Resep" eyebrow="Koleksi Pekat Coffee" />
      <Screen noTop>
        <EmptyState
          icon={<WarningCircle size={ICON_SIZE["3xl"]} />}
          title="Gagal memuat resep"
          description={message}
          actions={<Button variant="secondary" label="Coba lagi" onClick={retry} />}
        />
      </Screen>
    </AppShell>
  );
}

function RecipesPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const { settings, methods, methodMap } = useAppStore();
  const toggleFavorite = useToggleFavorite();
  const [query, setQuery] = useState("");
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const rows = Route.useLoaderData();
  const recipes = useMemo(() => rows.map(toRecipe), [rows]);
  const method = search.method && methodMap[search.method] ? search.method : "all";
  const activeMethodLabel = method === "all" ? null : resolveMethod(methodMap, method).label;

  const setMethodFilter = (next: BrewMethodId | "all") => {
    void navigate({
      to: "/recipes",
      search: next === "all" ? {} : { method: next },
      replace: true,
    });
  };

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      if (method !== "all" && recipe.method !== method) return false;
      if (favoritesOnly && !recipe.favorite) return false;
      if (!normalized) return true;
      const methodLabel = resolveMethod(methodMap, recipe.method).label.toLowerCase();
      return (
        recipe.name.toLowerCase().includes(normalized) ||
        methodLabel.includes(normalized) ||
        recipe.notes.some((note) => note.toLowerCase().includes(normalized))
      );
    });
  }, [recipes, method, favoritesOnly, query, methodMap]);

  const favoriteCount = recipes.filter((recipe) => recipe.favorite).length;
  const hasFilters = query.trim().length > 0 || method !== "all" || favoritesOnly;

  const resetFilters = () => {
    setQuery("");
    setFavoritesOnly(false);
    setMethodFilter("all");
  };

  return (
    <AppShell nav>
      <PageHeader
        title={activeMethodLabel ?? "Resep"}
        subtitle={`${recipes.length} resep · ${favoriteCount} favorit`}
        eyebrow="Koleksi Pekat Coffee"
      />
      <Screen noTop>
        <div {...stylex.props(styles.searchWrap)}>
          <TextInput
            label="Cari resep"
            isLabelHidden
            placeholder="Cari resep, metode, atau catatan"
            value={query}
            onChange={setQuery}
            startIcon={<MagnifyingGlass size={ICON_SIZE.md} />}
            hasClear
          />
        </div>

        <div {...stylex.props(styles.filterRow)} role="group" aria-label="Filter resep">
          <Chip
            selected={method === "all" && !favoritesOnly}
            onClick={() => {
              setFavoritesOnly(false);
              setMethodFilter("all");
            }}
          >
            Semua
          </Chip>
          <Chip
            selected={favoritesOnly}
            icon={<Heart size={ICON_SIZE.xs} />}
            onClick={() => setFavoritesOnly((current) => !current)}
          >
            Favorit
          </Chip>
          {methods.map((item) => (
            <Chip
              key={item.id}
              selected={method === item.id}
              icon={<MethodIcon method={item.id} size={ICON_SIZE.xsPlus} />}
              onClick={() => {
                setFavoritesOnly(false);
                setMethodFilter(item.id);
              }}
            >
              {item.shortLabel}
            </Chip>
          ))}
        </div>

        <div {...stylex.props(styles.countRow)}>
          <span {...stylex.props(styles.count)}>{filtered.length} resep ditemukan</span>
          {hasFilters ? (
            <button type="button" onClick={resetFilters} {...stylex.props(styles.activeQuery)}>
              Reset filter
            </button>
          ) : (
            <span {...stylex.props(styles.activeQuery)}>Diurutkan: favorit dahulu</span>
          )}
        </div>

        {filtered.length > 0 ? (
          <div {...stylex.props(styles.list, glass.panel)}>
            {[...filtered]
              .sort((a, b) => Number(b.favorite) - Number(a.favorite))
              .map((recipe) => (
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
        ) : (
          <EmptyState
            icon={<MagnifyingGlassMinus size={ICON_SIZE["3xl"]} />}
            title="Resep tidak ditemukan"
            description="Coba kata kunci lain, ganti metode, atau reset semua filter."
            actions={<Button variant="secondary" label="Reset filter" onClick={resetFilters} />}
          />
        )}
      </Screen>

      <Link to="/recipes/new" {...stylex.props(styles.fab)}>
        <Plus size={ICON_SIZE.mdPlus} weight="bold" />
        Buat resep
      </Link>
    </AppShell>
  );
}
