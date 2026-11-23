import { createServerFn } from "@tanstack/react-start";

import {
  recipeInputSchema,
  recipeUpdate,
  type RecipeInput,
  type RecipeUpdate,
} from "#/lib/contract/recipe";
import { getMethod } from "#/lib/db/queries/method";
import {
  createRecipe,
  getRecipe,
  getRecipes,
  getRecipesByMethodSlug,
  softDeleteRecipe,
  updateRecipe,
} from "#/lib/db/queries/recipe";
import { HttpError } from "#/server/http";
import { authMiddleware } from "#/server/middleware";

function parseRecipeInput(data: unknown): RecipeInput {
  const parsed = recipeInputSchema.safeParse(data);

  if (!parsed.success) {
    throw new HttpError(422, "Input tidak valid", parsed.error.issues);
  }

  return parsed.data;
}

function parseRecipeUpdate(data: unknown): RecipeUpdate {
  const parsed = recipeUpdate.safeParse(data);

  if (!parsed.success) {
    throw new HttpError(422, "Input tidak valid", parsed.error.issues);
  }

  return parsed.data;
}

export const getRecipesFn = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return await getRecipes();
  } catch (error) {
    console.error("Gagal memuat resep:", error);
    throw new HttpError(500, "Gagal memuat resep");
  }
});

export const getRecipesByMethodSlugFn = createServerFn({
  method: "GET",
})
  .validator((data: { slug: string }) => {
    if (!data.slug) {
      throw new HttpError(400, "Slug metode tidak boleh kosong");
    }
    return data;
  })
  .handler(async ({ data }: { data: { slug: string } }) => {
    try {
      return await getRecipesByMethodSlug(data.slug);
    } catch (error) {
      console.error("Gagal memuat resep:", error);
      throw new HttpError(500, "Gagal memuat resep");
    }
  });

export const getRecipeByMethodSlugFn = createServerFn({
  method: "GET",
})
  .validator((data: { slug: string }) => {
    if (!data.slug) {
      throw new HttpError(400, "Slug metode tidak boleh kosong");
    }
    return data;
  })
  .handler(async ({ data }: { data: { slug: string } }) => {
    try {
      return await getRecipesByMethodSlug(data.slug);
    } catch (error) {
      console.error("Gagal memuat resep:", error);
      throw new HttpError(500, "Gagal memuat resep");
    }
  });

export const getRecipeFn = createServerFn({
  method: "GET",
})
  .validator((data: { id: string }) => {
    if (!data.id) {
      throw new HttpError(400, "ID resep tidak boleh kosong");
    }
    return data;
  })
  .handler(async ({ data }: { data: { id: string } }) => {
    try {
      return await getRecipe(data.id);
    } catch (error) {
      console.error("Gagal memuat resep:", error);
      throw new HttpError(500, "Gagal memuat resep");
    }
  });

export const createRecipeFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(parseRecipeInput)
  .handler(async ({ data, context }) => {
    try {
      const method = await getMethod(data.methodId);
      if (!method) {
        throw new HttpError(404, "Metode tidak ditemukan");
      }

      const created = await createRecipe({ ...data, userId: context.session.user.id });
      if (!created) {
        throw new HttpError(500, "Gagal membuat resep");
      }

      return created;
    } catch (error) {
      if (error instanceof HttpError) throw error;

      console.error("Gagal membuat resep:", error);
      throw new HttpError(500, "Gagal membuat resep");
    }
  });

export const updateRecipeFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: string; data: unknown }) => {
    if (!input.id) {
      throw new HttpError(400, "ID resep tidak boleh kosong");
    }

    return { id: input.id, data: parseRecipeUpdate(input.data) };
  })
  .handler(async ({ data }: { data: { id: string; data: RecipeUpdate } }) => {
    const updated = await updateRecipe(data.id, data.data);
    if (!updated) {
      throw new HttpError(404, "Resep tidak ditemukan");
    }

    return updated;
  });

export const deleteRecipeFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: { id: string }) => {
    if (!data.id) {
      throw new HttpError(400, "ID resep tidak boleh kosong");
    }
    return data;
  })
  .handler(async ({ data }: { data: { id: string } }) => {
    const deleted = await softDeleteRecipe(data.id);
    if (!deleted) {
      throw new HttpError(404, "Resep tidak ditemukan");
    }

    return deleted;
  });
