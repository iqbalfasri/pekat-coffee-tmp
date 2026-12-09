import "@tanstack/react-start/server-only";
import { betterAuthInstance } from "#/lib/auth/auth";

export class HttpError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.details = details;
  }
}

export function getSessionFromRequest(request: Request) {
  return betterAuthInstance.api.getSession({ headers: request.headers });
}
