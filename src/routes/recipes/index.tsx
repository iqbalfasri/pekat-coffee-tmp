import {
  HeartIcon as Heart,
  PlusIcon as Plus,
  MagnifyingGlassIcon as MagnifyingGlass,
  MagnifyingGlassMinusIcon as MagnifyingGlassMinus,
  WarningCircleIcon as WarningCircle,
  XIcon as X,
} from "@phosphor-icons/react";
import * as stylex from "@stylexjs/stylex";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { MethodIcon } from "#/components/brand/MethodIcon";
import { AppShell } from "#/components/layout/AppShell";
import { Screen } from "#/components/layout/Screen";
import { PageHeader } from "#/components/layout/TopBar";
import { RecipeCard } from "#/components/recipe/RecipeCard";
import { Button } from "#/components/ui/Button";
import { Chip } from "#/components/ui/Chip";
import { EmptyState } from "#/components/ui/EmptyState";
import { TextField } from "#/components/ui/TextField";
import { resolveMethod } from "#/data/methods";
import { getRecipesFn, updateRecipeFn } from "#/functions/recipe.functions";
import { toRecipe } from "#/lib/recipe";
import type { BrewMethodId, Recipe } from "#/lib/types";
import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";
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
    gap: space.md,
    paddingBottom: space["5xl"],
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
    borderRadius: radius.full,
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
  clear: {
    display: "grid",
    placeItems: "center",
    width: "28px",
    height: "28px",
    borderRadius: radius.full,
    color: colors.textMuted,
    ":hover": {
      backgroundColor: colors.surfaceMuted,
      color: colors.textPrimary,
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
          icon={<WarningCircle size={28} />}
          title="Gagal memuat resep"
          description={message}
          action={
            <Button variant="secondary" onClick={retry}>
              Coba lagi
            </Button>
          }
        />
      </Screen>
    </AppShell>
  );
}

function RecipesPage() {
  const router = useRouter();
  const { settings, methods, methodMap } = useAppStore();
  const { showToast } = useToast();
  const [query, setQuery] = useState("");
  const [method, setMethod] = useState<BrewMethodId | "all">("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const rows = Route.useLoaderData();
  const recipes = useMemo(() => rows.map(toRecipe), [rows]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return recipes.filter((recipe) => {
      if (method !== "all" && recipe.method !== method) return false;
      if (favoritesOnly && !recipe.favorite) return false;
      if (!normalized) return true;
      const methodLabel = resolveMethod(methodMap, recipe.method).label.toLowerCase();
      return (
        recipe.name.toLowerCase().includes(normalized) ||
        recipe.bean.toLowerCase().includes(normalized) ||
        recipe.origin.toLowerCase().includes(normalized) ||
        methodLabel.includes(normalized) ||
        recipe.notes.some((note) => note.toLowerCase().includes(normalized))
      );
    });
  }, [recipes, method, favoritesOnly, query, methodMap]);

  const favoriteCount = recipes.filter((recipe) => recipe.favorite).length;
  const hasFilters = query.trim().length > 0 || method !== "all" || favoritesOnly;

  const resetFilters = () => {
    setQuery("");
    setMethod("all");
    setFavoritesOnly(false);
  };

  const toggleFavorite = async (recipe: Recipe) => {
    try {
      await updateRecipeFn({ data: { id: recipe.id, data: { favorite: !recipe.favorite } } });
      showToast(recipe.favorite ? "Dihapus dari favorit" : "Disimpan ke favorit");
      await router.invalidate();
    } catch (error) {
      console.error("Gagal memperbarui favorit:", error);
      showToast("Gagal memperbarui favorit.", { variant: "danger" });
    }
  };

  return (
    <AppShell nav>
      <PageHeader
        title="Resep"
        subtitle={`${recipes.length} resep · ${favoriteCount} favorit`}
        eyebrow="Koleksi Pekat Coffee"
      />
      <Screen noTop>
        <div {...stylex.props(styles.searchWrap)}>
          <TextField
            aria-label="Cari resep"
            placeholder="Cari resep, biji, atau metode"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            leadingIcon={<MagnifyingGlass size={18} />}
            trailing={
              query ? (
                <button
                  type="button"
                  aria-label="Hapus pencarian"
                  onClick={() => setQuery("")}
                  {...stylex.props(styles.clear)}
                >
                  <X size={15} weight="bold" />
                </button>
              ) : null
            }
          />
        </div>

        <div {...stylex.props(styles.filterRow)} role="group" aria-label="Filter resep">
          <Chip
            selected={method === "all" && !favoritesOnly}
            onClick={() => {
              setMethod("all");
              setFavoritesOnly(false);
            }}
          >
            Semua
          </Chip>
          <Chip
            selected={favoritesOnly}
            icon={<Heart size={14} />}
            onClick={() => setFavoritesOnly((current) => !current)}
          >
            Favorit
          </Chip>
          {methods.map((item) => (
            <Chip
              key={item.id}
              selected={method === item.id}
              icon={<MethodIcon method={item.id} size={15} />}
              onClick={() => {
                setMethod(item.id);
                setFavoritesOnly(false);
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
          <div {...stylex.props(styles.list)}>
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
            icon={<MagnifyingGlassMinus size={28} />}
            title="Resep tidak ditemukan"
            description="Coba kata kunci lain, ganti metode, atau reset semua filter."
            action={
              <Button variant="secondary" onClick={resetFilters}>
                Reset filter
              </Button>
            }
          />
        )}
      </Screen>

      <Link to="/recipes/new" {...stylex.props(styles.fab)}>
        <Plus size={19} weight="bold" />
        Buat resep
      </Link>
    </AppShell>
  );
}
