import "@tanstack/react-start/server-only";
import { and, eq, isNull } from "drizzle-orm";

import type { BeanInput } from "#/lib/contract/bean";
import { db } from "#/lib/db";
import { bean } from "#/lib/db/schemas";

const alive = isNull(bean.deletedAt);
const columns = { deletedAt: false, userId: false } as const;

export async function listBeans(userId: string | null | undefined) {
  if (!userId) return [];

  return db.query.bean.findMany({
    where: {
      userId,
      deletedAt: { isNull: true },
    },
    columns,
    orderBy: { createdAt: "desc" },
  });
}

export async function createBean(input: BeanInput, userId: string) {
  const [row] = await db
    .insert(bean)
    .values({ ...input, userId })
    .returning();

  return row ?? null;
}

export async function softDeleteBean(id: string, userId: string) {
  const [row] = await db
    .update(bean)
    .set({ deletedAt: new Date() })
    .where(and(eq(bean.id, id), eq(bean.userId, userId), alive))
    .returning();

  return row ?? null;
}
