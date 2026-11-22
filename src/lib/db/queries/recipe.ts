import "@tanstack/react-start/server-only";
import { and, eq, isNull } from "drizzle-orm";

import type { RecipeInput, RecipeUpdate } from "#/lib/contract/recipe";
import { db } from "#/lib/db";
import { recipe } from "#/lib/db/schemas";
import { HttpError } from "#/server/http";

import { methodSlugIsExist } from "./method";

const alive = isNull(recipe.deletedAt);

export async function getRecipesByMethodSlug(slug: string) {
  return db.query.recipe.findMany({
    where: {
      method: { slug, deletedAt: { isNull: true } },
      deletedAt: { isNull: true },
    },
    orderBy: { createdAt: "desc" },
    columns: {
      deletedAt: false,
    },
    with: {
      method: {
        columns: {
          deletedAt: false,
        },
      },
      bean: {
        columns: {
          deletedAt: false,
          userId: false,
        },
      },
    },
  });
}

export async function getRecipes() {
  return db.query.recipe.findMany({
    where: {
      method: { deletedAt: { isNull: true } },
      deletedAt: { isNull: true },
    },
    columns: {
      deletedAt: false,
    },
    with: {
      method: {
        columns: {
          deletedAt: false,
        },
      },
      bean: {
        columns: {
          deletedAt: false,
          userId: false,
        },
      },
    },
  });
}

export async function getRecipe(id: string) {
  const row = await db.query.recipe.findFirst({
    where: {
      id,
      deletedAt: { isNull: true },
      method: { deletedAt: { isNull: true } },
    },
    columns: {
      deletedAt: false,
    },
    with: {
      method: {
        columns: {
          deletedAt: false,
        },
      },
      bean: {
        columns: {
          deletedAt: false,
          userId: false,
        },
      },
    },
  });

  return row ?? null;
}

export async function createRecipe(data: RecipeInput) {
  const [row] = await db.insert(recipe).values(data).onConflictDoNothing().returning();

  return row ?? null;
}

export async function createRecipeByMethodSlug(slug: string, data: RecipeInput) {
  const methodExist = await methodSlugIsExist(slug);

  if (!methodExist) {
    throw new HttpError(404, "Metode tidak ditemukan");
  }

  return createRecipe(data);
}

export async function updateRecipe(id: string, updateData: RecipeUpdate) {
  const [row] = await db
    .update(recipe)
    .set(updateData)
    .where(and(eq(recipe.id, id), alive))
    .returning();

  return row ?? null;
}

export async function softDeleteRecipe(id: string) {
  const [row] = await db
    .update(recipe)
    .set({
      deletedAt: new Date(),
    })
    .where(and(eq(recipe.id, id), alive))
    .returning();

  return row ?? null;
}
