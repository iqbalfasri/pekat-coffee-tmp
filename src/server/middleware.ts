import { createMiddleware } from "@tanstack/react-start";

import { getSessionFromRequest, HttpError } from "./http";

export const sessionMiddleware = createMiddleware().server(async ({ request, next }) => {
  const session = await getSessionFromRequest(request);

  return await next({ context: { session } });
});

export const authMiddleware = createMiddleware().server(async ({ request, next }) => {
  const session = await getSessionFromRequest(request);
  if (!session) throw new HttpError(401, "Unauthorized");

  return await next({ context: { session } });
});
