import { createFileRoute } from "@tanstack/react-router";

import { methodInputSchema } from "#/lib/contract/method";
import { getMethod, softDeleteMethod, updateMethod } from "#/lib/db/queries/method";
import { jsonError, jsonSuccess } from "#/server/http";
import { authMiddleware } from "#/server/middleware";

export const Route = createFileRoute("/api/method/$methodId")({
  server: {
    middleware: [authMiddleware],
    handlers: {
      GET: async ({ params }) => jsonSuccess(await getMethod(params.methodId)),
      PATCH: async ({ request, params }) => {
        const parsed = methodInputSchema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return jsonError(422, "Input not valid", parsed.error.issues);

        const updated = await updateMethod(params.methodId, parsed.data);
        return updated ? jsonSuccess(updated, 201) : jsonError(404, "Method not found");
      },
      DELETE: async ({ params }) => {
        const deleted = await softDeleteMethod(params.methodId);
        return deleted ? jsonSuccess(deleted, 201) : jsonError(404, "Method not found");
      },
    },
  },
});
