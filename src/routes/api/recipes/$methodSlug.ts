import { createFileRoute } from "@tanstack/react-router";

import { recipeInputSchema } from "#/lib/contract/recipe";
import { getMethodBySlug } from "#/lib/db/queries/method";
import { createRecipeByMethodSlug, getRecipesByMethodSlug } from "#/lib/db/queries/recipe";
import { jsonError, jsonErrorFrom, jsonSuccess } from "#/server/http";

export const Route = createFileRoute("/api/recipes/$methodSlug")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        try {
          return jsonSuccess(await getRecipesByMethodSlug(params.methodSlug));
        } catch (error) {
          return jsonErrorFrom(error, "Gagal memuat resep");
        }
      },
      POST: async ({ params, request }) => {
        try {
          const method = await getMethodBySlug(params.methodSlug);
          if (!method) return jsonError(404, "Metode tidak ditemukan");

          const payload = await request.json().catch(() => null);
          const parsed = recipeInputSchema.safeParse(
            payload && typeof payload === "object" ? { ...payload, methodId: method.id } : payload,
          );
          if (!parsed.success) return jsonError(422, "Input tidak valid", parsed.error.issues);

          const created = await createRecipeByMethodSlug(params.methodSlug, parsed.data);
          if (!created) return jsonError(500, "Gagal membuat resep");

          return jsonSuccess(created, 201);
        } catch (error) {
          return jsonErrorFrom(error, "Gagal membuat resep");
        }
      },
    },
  },
});
