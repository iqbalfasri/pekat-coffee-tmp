import type { MethodDTO, MethodInput, MethodUpdate } from "#/lib/contract/method";

import type { RecipeDTO, RecipeInput, RecipeUpdate } from "./contract/recipe";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly body: unknown,
  ) {
    super(`API ${status}`);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }

  const response = await fetch(path, { ...init, headers });

  if (response.status === 204) return undefined as T;

  const body = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(response.status, body);

  return body as T;
}

export const api = {
  methods: {
    list: () => request<MethodDTO[]>("/api/methods"),
    get: (id: string) => request<MethodDTO>(`/api/methods/${encodeURIComponent(id)}`),
    create: (input: MethodInput) =>
      request<MethodDTO>("/api/methods", {
        method: "POST",
        body: JSON.stringify(input),
      }),
    update: (id: string, patch: MethodUpdate) =>
      request<MethodDTO>(`/api/methods/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      }),
    remove: (id: string) =>
      request<void>(`/api/methods/${encodeURIComponent(id)}`, {
        method: "DELETE",
      }),
  },

  recipes: {
    list: () => request<RecipeDTO[]>("/api/recipes"),
    get: (id: string) => request<RecipeDTO>(`/api/recipes/${encodeURIComponent(id)}`),
    create: (input: RecipeInput) =>
      request<RecipeDTO>("/api/recipes", {
        method: "POST",
        body: JSON.stringify(input),
      }),
    update: (id: string, patch: RecipeUpdate) =>
      request<RecipeDTO>(`/api/recipes/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(patch),
      }),
    remove: (id: string) =>
      request<void>(`/api/recipes/${encodeURIComponent(id)}`, {
        method: "DELETE",
      }),
  },
};
