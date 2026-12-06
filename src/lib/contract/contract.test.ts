import { describe, expect, it } from "vitest";

import { methodInputSchema } from "./method";
import { recipeInputSchema, recipeUpdate } from "./recipe";

describe("recipeInputSchema", () => {
  it("strips server-owned fields from client input", () => {
    const parsed = recipeInputSchema.parse({
      name: "V60 Pagi",
      shortName: "V60 Pagi",
      methodId: "method-1",
      id: "spoofed-id",
      userId: "victim-id",
      deletedAt: new Date().toISOString(),
    });

    expect(parsed).not.toHaveProperty("id");
    expect(parsed).not.toHaveProperty("userId");
    expect(parsed).not.toHaveProperty("deletedAt");
  });

  it("update schema is partial and still strips userId", () => {
    const parsed = recipeUpdate.parse({ favorite: true, userId: "victim-id" });

    expect(parsed.favorite).toBe(true);
    expect(parsed).not.toHaveProperty("userId");
  });
});

describe("methodInputSchema", () => {
  it("strips server-owned fields from client input", () => {
    const parsed = methodInputSchema.parse({
      name: "V60",
      slug: "v60",
      id: "spoofed-id",
      userId: "victim-id",
    });

    expect(parsed).not.toHaveProperty("id");
    expect(parsed).not.toHaveProperty("userId");
  });

  it("rejects a non-slug slug", () => {
    expect(() => methodInputSchema.parse({ name: "Bad", slug: "Not A Slug!" })).toThrow();
  });
});
