import { createFileRoute, getRouteApi } from "@tanstack/react-router";

import { MissingRecipeEditor, RecipeEditor } from "#/components/recipe/RecipeEditor";
import { toRecipe } from "#/lib/recipe";

const detailRoute = getRouteApi("/recipes/$recipeId");

export const Route = createFileRoute("/recipes/$recipeId/edit")({
  component: EditRecipePage,
});

function EditRecipePage() {
  const row = detailRoute.useLoaderData();

  if (!row) return <MissingRecipeEditor />;

  const recipe = toRecipe(row);

  return <RecipeEditor key={recipe.id} recipe={recipe} />;
}
