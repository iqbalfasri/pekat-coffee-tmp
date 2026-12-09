import type { InferSelectModel } from "drizzle-orm";
import { createInsertSchema } from "drizzle-orm/zod";
import * as z from "zod";

import { SLUG_PATTER } from "../constant";
import type { method } from "../db/schemas";
import { method as methodSchema } from "../db/schemas/method";
import type { Json } from "./json";

export const methodInputSchema = createInsertSchema(methodSchema, {
  slug: z.string().trim().min(1).regex(SLUG_PATTER),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  deletedAt: true,
  userId: true,
});

export const methodUpdate = methodInputSchema.partial();

export type MethodInput = z.infer<typeof methodInputSchema>;
export type MethodUpdate = z.infer<typeof methodUpdate>;

export type MethodRow = InferSelectModel<typeof method>;
export type MethodDTO = Json<MethodRow>;
