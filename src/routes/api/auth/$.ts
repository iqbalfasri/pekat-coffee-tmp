import { createFileRoute } from "@tanstack/react-router";

import { betterAuthInstance } from "#/lib/auth/auth";

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => betterAuthInstance.handler(request),
      POST: ({ request }) => betterAuthInstance.handler(request),
    },
  },
});
