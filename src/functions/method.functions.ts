import { createServerFn } from "@tanstack/react-start";

import { methodInputSchema, type MethodInput } from "#/lib/contract/method";
import {
  createMethod,
  getMethod,
  getMethodBySlug,
  listMethods,
  methodSlugIsExist,
  softDeleteMethod,
  updateMethod,
} from "#/lib/db/queries/method";
import { HttpError } from "#/server/http";
import { authMiddleware } from "#/server/middleware";

function parseMethodInput(data: unknown): MethodInput {
  const parsed = methodInputSchema.safeParse(data);

  if (!parsed.success) {
    throw new HttpError(422, "Input tidak valid", parsed.error.issues);
  }

  return parsed.data;
}

export const getMethodBySlugFn = createServerFn({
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
      return await getMethodBySlug(data.slug);
    } catch (error) {
      console.error("Gagal memuat metode:", error);
      throw new HttpError(500, "Gagal memuat metode");
    }
  });

export const listMethodsFn = createServerFn({ method: "GET" }).handler(async () => {
  try {
    return await listMethods();
  } catch (error) {
    console.error("Gagal memuat metode:", error);
    throw new HttpError(500, "Gagal memuat metode");
  }
});

export const getMethodFn = createServerFn({ method: "GET" })
  .validator((data: { id: string }) => {
    if (!data.id) {
      throw new HttpError(400, "ID metode tidak boleh kosong");
    }
    return data;
  })
  .handler(async ({ data }: { data: { id: string } }) => {
    try {
      return await getMethod(data.id);
    } catch (error) {
      console.error("Gagal memuat metode:", error);
      throw new HttpError(500, "Gagal memuat metode");
    }
  });

export const createMethodFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(parseMethodInput)
  .handler(async ({ data }: { data: MethodInput }) => {
    if (await methodSlugIsExist(data.slug)) {
      throw new HttpError(409, "Slug metode sudah dipakai");
    }

    const created = await createMethod(data);
    if (!created) {
      throw new HttpError(409, "Slug metode sudah dipakai");
    }

    return created;
  });

export const updateMethodFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: string; data: unknown }) => {
    if (!input.id) {
      throw new HttpError(400, "ID metode tidak boleh kosong");
    }

    return { id: input.id, data: parseMethodInput(input.data) };
  })
  .handler(async ({ data }: { data: { id: string; data: MethodInput } }) => {
    const updated = await updateMethod(data.id, data.data);
    if (!updated) {
      throw new HttpError(404, "Metode tidak ditemukan");
    }

    return updated;
  });

export const deleteMethodFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: { id: string }) => {
    if (!data.id) {
      throw new HttpError(400, "ID metode tidak boleh kosong");
    }
    return data;
  })
  .handler(async ({ data }: { data: { id: string } }) => {
    const deleted = await softDeleteMethod(data.id);
    if (!deleted) {
      throw new HttpError(404, "Metode tidak ditemukan");
    }

    return deleted;
  });
