import { createFileRoute } from "@tanstack/react-router";

import { MissingRecipeEditor, RecipeEditor } from "#/components/recipe/RecipeEditor";
import { useAppStore } from "#/providers/AppStoreProvider";

export const Route = createFileRoute("/recipes/$recipeId/edit")({
  component: EditRecipePage,
});

function EditRecipePage() {
  const { recipeId } = Route.useParams();
  const { getRecipe } = useAppStore();
  const recipe = getRecipe(recipeId);

  if (!recipe) return <MissingRecipeEditor />;

  return <RecipeEditor key={recipe.id} recipe={recipe} />;
}
