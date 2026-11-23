import { METHOD_LIST } from "#/data/methods";
import { db } from "#/lib/db";
import { method } from "#/lib/db/schemas";

export async function seedMethod() {
  await db
    .insert(method)
    .values(
      METHOD_LIST.map((meta) => ({
        id: meta.id,
        name: meta.label,
        slug: meta.id,
        description: meta.description,
      })),
    )
    .onConflictDoNothing();
}
