import type { InferSelectModel } from "drizzle-orm";
import { createInsertSchema } from "drizzle-orm/zod";
import * as z from "zod";

import { brew as brewSchema } from "../db/schemas/brew";
import type { Json } from "./json";

const tastingSchema = z.object({
  acidity: z.number().int().min(1).max(5),
  body: z.number().int().min(1).max(5),
  sweetness: z.number().int().min(1).max(5),
  bitterness: z.number().int().min(1).max(5),
});

const brewStepSchema = z.object({
  id: z.string(),
  label: z.string(),
  instruction: z.string(),
  durationSec: z.number(),
  targetWaterMl: z.number().optional(),
});

const recipeSnapshotSchema = z.object({
  id: z.string(),
  name: z.string(),
  method: z.string(),
  description: z.string(),
  bean: z.string(),
  beanId: z.string().nullish(),
  origin: z.string(),
  roast: z.enum(["Light", "Medium-Light", "Medium", "Medium-Dark", "Dark"]),
  coffeeG: z.number(),
  waterMl: z.number(),
  ratio: z.number(),
  tempC: z.number(),
  grind: z.string(),
  totalSec: z.number(),
  steps: z.array(brewStepSchema),
  notes: z.array(z.string()),
  favorite: z.boolean(),
  isCustom: z.boolean().optional(),
});

export const brewInputSchema = createInsertSchema(brewSchema, {
  tasting: tastingSchema,
  recipeSnapshot: recipeSnapshotSchema,
  brewedAt: z.coerce.date(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
  userId: true,
});

export type BrewInput = z.infer<typeof brewInputSchema>;

export type BrewRow = Omit<InferSelectModel<typeof brewSchema>, "deletedAt" | "userId">;
export type BrewDTO = Json<BrewRow>;
