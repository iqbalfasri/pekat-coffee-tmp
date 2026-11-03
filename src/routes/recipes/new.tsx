import { createFileRoute } from "@tanstack/react-router";

import { RecipeEditor } from "#/components/recipe/RecipeEditor";

export const Route = createFileRoute("/recipes/new")({
  component: NewRecipePage,
});

function NewRecipePage() {
  return <RecipeEditor />;
}
