import { createFileRoute } from "@tanstack/react-router";

import { methodInputSchema } from "#/lib/contract/method";
import { createMethod, listMethods, methodSlugIsExist } from "#/lib/db/queries/method";
import { jsonError, jsonSuccess } from "#/server/http";
import { authMiddleware } from "#/server/middleware";

export const Route = createFileRoute("/api/method/")({
  server: {
    middleware: [authMiddleware],
    handlers: {
      GET: async () => jsonSuccess(await listMethods()),
      POST: async ({ request }) => {
        const parsed = methodInputSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return jsonError(422, "Input not valid", parsed.error.issues);

        if (await methodSlugIsExist(parsed.data.slug)) {
          return jsonError(409, "Slug metode sudah dipakai");
        }

        const created = await createMethod(parsed.data);
        if (!created) return jsonError(409, "Slug metode sudah dipakai");

        return jsonSuccess(created, 201);
      },
    },
  },
});
