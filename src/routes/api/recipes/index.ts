import { createFileRoute } from "@tanstack/react-router";

import { getRecipes } from "#/lib/db/queries/recipe";
import { jsonErrorFrom, jsonSuccess } from "#/server/http";

export const Route = createFileRoute("/api/recipes/")({
  server: {
    handlers: {
      GET: async () => {
        try {
          return jsonSuccess(await getRecipes());
        } catch (error) {
          return jsonErrorFrom(error, "Gagal memuat resep");
        }
      },
    },
  },
});
