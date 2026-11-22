import "@tanstack/react-start/server-only";
import { betterAuthInstance } from "#/lib/auth/auth";
import type { Json } from "#/lib/contract/json";

export type JsonSuccess<T> = { data: Json<T> };
export type JsonError = { error: { message: string; details?: unknown } };

export type JsonSuccessResponse<T> = Response & {
  json(): Promise<JsonSuccess<T>>;
};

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

export function jsonSuccess<T>(data: T, status = 200): JsonSuccessResponse<T> {
  return Response.json({ data }, { status }) satisfies JsonSuccessResponse<T>;
}

export function jsonError(status: number, message: string, details?: unknown) {
  return Response.json({ error: { message, details } } satisfies JsonError, { status });
}

export function jsonErrorFrom(error: unknown, fallbackMessage: string) {
  if (error instanceof HttpError) {
    return jsonError(error.status, error.message, error.details);
  }

  console.error(error);
  return jsonError(500, fallbackMessage);
}
