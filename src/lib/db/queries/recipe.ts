import "@tanstack/react-start/server-only";
import { and, eq, isNull } from "drizzle-orm";

import type { RecipeInput, RecipeUpdate } from "#/lib/contract/recipe";
import { db } from "#/lib/db";
import { recipe } from "#/lib/db/schemas";

const alive = isNull(recipe.deletedAt);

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

export async function createRecipe(data: RecipeInput & { userId?: string | null }) {
  const [row] = await db.insert(recipe).values(data).onConflictDoNothing().returning();

  return row ?? null;
}

export async function updateRecipe(id: string, updateData: RecipeUpdate, userId: string) {
  const [row] = await db
    .update(recipe)
    .set(updateData)
    .where(and(eq(recipe.id, id), eq(recipe.userId, userId), alive))
    .returning();

  return row ?? null;
}

export async function softDeleteRecipe(id: string, userId: string) {
  const [row] = await db
    .update(recipe)
    .set({
      deletedAt: new Date(),
    })
    .where(and(eq(recipe.id, id), eq(recipe.userId, userId), alive))
    .returning();

  return row ?? null;
}
