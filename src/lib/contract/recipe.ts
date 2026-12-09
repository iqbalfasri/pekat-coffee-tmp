import type { InferSelectModel } from "drizzle-orm";
import { createInsertSchema } from "drizzle-orm/zod";
import * as z from "zod";

import type { bean, method, recipe } from "../db/schemas";
import { recipe as recipeSchema } from "../db/schemas/recipe";
import type { Json } from "./json";

const brewStepSchema = z.object({
  id: z.string(),
  label: z.string(),
  instruction: z.string(),
  durationSec: z.number(),
  targetWaterMl: z.number().optional(),
});

export const recipeInputSchema = createInsertSchema(recipeSchema, {
  steps: z.array(brewStepSchema).nullish(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
  userId: true,
});

export const recipeUpdate = recipeInputSchema.partial();

export type RecipeInput = z.infer<typeof recipeInputSchema>;
export type RecipeUpdate = z.infer<typeof recipeUpdate>;

export type RecipeRow = Omit<InferSelectModel<typeof recipe>, "deletedAt"> & {
  method: Omit<InferSelectModel<typeof method>, "deletedAt">;
  bean: Omit<InferSelectModel<typeof bean>, "deletedAt" | "userId"> | null;
};
export type RecipeDTO = Json<RecipeRow>;
