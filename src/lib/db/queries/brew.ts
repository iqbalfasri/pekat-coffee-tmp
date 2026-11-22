import "@tanstack/react-start/server-only";
import { and, eq, isNull } from "drizzle-orm";

import type { BrewInput } from "#/lib/contract/brew";
import { db } from "#/lib/db";
import { brew } from "#/lib/db/schemas";

const alive = isNull(brew.deletedAt);
const columns = { deletedAt: false, userId: false } as const;

export async function listBrews(userId: string | null | undefined) {
  if (!userId) return [];

  return db.query.brew.findMany({
    where: {
      userId,
      deletedAt: { isNull: true },
    },
    columns,
    orderBy: {
      brewedAt: "desc",
      createdAt: "desc",
    },
  });
}

export async function createBrew(input: BrewInput, userId: string) {
  const [row] = await db
    .insert(brew)
    .values({ ...input, userId })
    .returning();

  return row ?? null;
}

export async function softDeleteBrew(id: string, userId: string) {
  const [row] = await db
    .update(brew)
    .set({ deletedAt: new Date() })
    .where(and(eq(brew.id, id), eq(brew.userId, userId), alive))
    .returning();

  return row ?? null;
}
