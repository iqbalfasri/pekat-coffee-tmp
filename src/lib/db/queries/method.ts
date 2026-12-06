import "@tanstack/react-start/server-only";
import { and, eq, getColumns, isNull } from "drizzle-orm";

import type { MethodInput, MethodUpdate } from "#/lib/contract/method";
import { db } from "#/lib/db";
import { method } from "#/lib/db/schemas";

const alive = isNull(method.deletedAt);

export function listMethods() {
  const { deletedAt, ...aliveData } = getColumns(method);
  return db.select(aliveData).from(method).where(alive).orderBy(method.createdAt);
}

export async function getMethod(id: string) {
  const [row] = await db
    .select()
    .from(method)
    .where(and(eq(method.id, id), alive))
    .limit(1);

  return row ?? null;
}

export async function methodSlugIsExist(slug: string) {
  const [row] = await db
    .select({ id: method.id })
    .from(method)
    .where(and(eq(method.slug, slug), alive))
    .limit(1);

  return Boolean(row);
}

export async function getMethodBySlug(slug: string) {
  const [row] = await db
    .select({ id: method.id, slug: method.slug })
    .from(method)
    .where(and(eq(method.slug, slug), alive))
    .limit(1);

  return row ?? null;
}

export async function createMethod(input: MethodInput & { userId?: string | null }) {
  const [row] = await db.insert(method).values(input).onConflictDoNothing().returning();

  return row ?? null;
}

export async function updateMethod(id: string, updateData: MethodUpdate, userId: string) {
  const [row] = await db
    .update(method)
    .set(updateData)
    .where(and(eq(method.id, id), eq(method.userId, userId), alive))
    .returning();

  return row ?? null;
}

export async function softDeleteMethod(id: string, userId: string) {
  const [row] = await db
    .update(method)
    .set({
      deletedAt: new Date(),
    })
    .where(and(eq(method.id, id), eq(method.userId, userId), alive))
    .returning();

  return row ?? null;
}
