import type { InferSelectModel } from "drizzle-orm";
import { createInsertSchema } from "drizzle-orm/zod";
import * as z from "zod";

import type { bean } from "../db/schemas";
import { bean as beanSchema } from "../db/schemas/bean";
import type { Json } from "./json";

export const beanInputSchema = createInsertSchema(beanSchema, {
  name: z.string().trim().min(1, "Nama bean wajib diisi"),
  origin: z.string().trim().nullish(),
  roast: z.string().trim().nullish(),
}).pick({ name: true, origin: true, roast: true });

export type BeanInput = z.infer<typeof beanInputSchema>;

export type BeanRow = Omit<InferSelectModel<typeof bean>, "deletedAt" | "userId">;
export type BeanDTO = Json<BeanRow>;
