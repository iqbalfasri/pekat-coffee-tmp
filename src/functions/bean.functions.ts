import { createServerFn } from "@tanstack/react-start";

import { beanInputSchema, type BeanInput } from "#/lib/contract/bean";
import { createBean, listBeans, softDeleteBean } from "#/lib/db/queries/bean";
import { HttpError } from "#/server/http";
import { authMiddleware, sessionMiddleware } from "#/server/middleware";

function parseBeanInput(data: unknown): BeanInput {
  const parsed = beanInputSchema.safeParse(data);

  if (!parsed.success) {
    throw new HttpError(422, "Input tidak valid", parsed.error.issues);
  }

  return parsed.data;
}

export const listBeansFn = createServerFn({ method: "GET" })
  .middleware([sessionMiddleware])
  .handler(async ({ context }) => {
    try {
      return await listBeans(context.session?.user.id);
    } catch (error) {
      console.error("Gagal memuat bean:", error);
      throw new HttpError(500, "Gagal memuat bean");
    }
  });

export const createBeanFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(parseBeanInput)
  .handler(async ({ data, context }) => {
    const created = await createBean(data, context.session.user.id);
    if (!created) {
      throw new HttpError(500, "Gagal menyimpan bean");
    }

    return created;
  });

export const deleteBeanFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: { id: string }) => {
    if (!data.id) {
      throw new HttpError(400, "ID bean tidak boleh kosong");
    }

    return data;
  })
  .handler(async ({ data, context }) => {
    const deleted = await softDeleteBean(data.id, context.session.user.id);
    if (!deleted) {
      throw new HttpError(404, "Bean tidak ditemukan");
    }

    return deleted;
  });
