import { Button } from "@astryxdesign/core/Button";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { CoffeeIcon as Coffee } from "@phosphor-icons/react";
import { createFileRoute, Outlet, useMatchRoute, useNavigate } from "@tanstack/react-router";

import { TimerSession } from "#/components/brew/TimerSession";
import { AppShell } from "#/components/layout/AppShell";
import { BackHeader } from "#/components/layout/TopBar";
import { getRecipeFn } from "#/functions/recipe.functions";
import { ICON_SIZE } from "#/lib/constant";
import { toRecipe } from "#/lib/recipe";
import { useAppStore } from "#/providers/AppStoreProvider";

export const Route = createFileRoute("/brew/$recipeId")({
  validateSearch: (search: Record<string, unknown>) => {
    const dose = Number(search.dose);
    const ratio = Number(search.ratio);
    return {
      dose: Number.isFinite(dose) && dose > 0 ? dose : undefined,
      ratio: Number.isFinite(ratio) && ratio > 0 ? ratio : undefined,
      autostart: search.autostart === 1 || search.autostart === "1" ? 1 : undefined,
      beanId: typeof search.beanId === "string" && search.beanId ? search.beanId : undefined,
      bean: typeof search.bean === "string" && search.bean ? search.bean : undefined,
    };
  },
  loader: async ({ params }) => await getRecipeFn({ data: { id: params.recipeId } }),
  component: BrewTimerPage,
});

function BrewTimerPage() {
  const { recipeId } = Route.useParams();
  const search = Route.useSearch();
  const { getRecipe } = useAppStore();
  const row = Route.useLoaderData();
  const recipe = row ? toRecipe(row) : (getRecipe(recipeId) ?? null);
  const navigate = useNavigate();
  const matchRoute = useMatchRoute();
  const isResult = matchRoute({
    to: "/brew/$recipeId/result",
    params: { recipeId },
    fuzzy: false,
  });

  if (isResult) return <Outlet />;

  if (!recipe || recipe.steps.length === 0) {
    return (
      <AppShell nav={false}>
        <BackHeader backTo="/recipes" title="Timer" />
        <EmptyState
          icon={<Coffee size={ICON_SIZE["3xl"]} />}
          title="Resep tidak ditemukan"
          description="Timer membutuhkan resep dengan langkah seduh. Kembali ke koleksi untuk memilih resep."
          actions={
            <Button
              variant="secondary"
              label="Kembali ke resep"
              onClick={() => void navigate({ to: "/recipes" })}
            />
          }
        />
      </AppShell>
    );
  }

  const sessionKey = [
    recipe.id,
    search.dose ?? recipe.coffeeG,
    search.ratio ?? recipe.ratio,
    recipe.steps.map((step) => step.durationSec).join("-"),
  ].join(":");

  return <TimerSession key={sessionKey} recipe={recipe} />;
}
