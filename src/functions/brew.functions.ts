import { createServerFn } from "@tanstack/react-start";

import { brewInputSchema, type BrewInput } from "#/lib/contract/brew";
import { createBrew, listBrews } from "#/lib/db/queries/brew";
import { getRecipe } from "#/lib/db/queries/recipe";
import { HttpError } from "#/server/http";
import { authMiddleware, sessionMiddleware } from "#/server/middleware";

function parseBrewInput(data: unknown): BrewInput {
  const parsed = brewInputSchema.safeParse(data);

  if (!parsed.success) {
    throw new HttpError(422, "Input tidak valid", parsed.error.issues);
  }

  return parsed.data;
}

export const listBrewsFn = createServerFn({ method: "GET" })
  .middleware([sessionMiddleware])
  .handler(async ({ context }) => {
    try {
      return await listBrews(context.session?.user.id);
    } catch (error) {
      console.error("Gagal memuat riwayat seduhan:", error);
      throw new HttpError(500, "Gagal memuat riwayat seduhan");
    }
  });

export const createBrewFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(parseBrewInput)
  .handler(async ({ data, context }) => {
    try {
      const recipe = await getRecipe(data.recipeId);
      if (!recipe) {
        throw new HttpError(404, "Resep tidak ditemukan");
      }

      const created = await createBrew(data, context.session.user.id);
      if (!created) {
        throw new HttpError(500, "Gagal menyimpan seduhan");
      }

      return created;
    } catch (error) {
      if (error instanceof HttpError) throw error;

      console.error("Gagal menyimpan seduhan:", error);
      throw new HttpError(500, "Gagal menyimpan seduhan");
    }
  });
