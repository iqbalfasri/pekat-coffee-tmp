import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

import type { BrewStep } from "#/lib/types";

import { user } from "./auth-schema";
import { bean } from "./bean";
import { method } from "./method";

export const recipe = sqliteTable("recipe", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),
  shortName: text("short_name").notNull(),
  description: text("description"),
  defaultCoffeeG: integer("default_coffee_g"),
  defaultWaterMl: integer("default_water_ml"),
  defaultTempC: integer("default_temp_c"),
  defaultGrind: text("default_grind_c"),
  totalSec: integer("total_sec"),
  ratio: integer("ratio"),
  favorite: integer("favorite", { mode: "boolean" }),
  notes: text("notes"),
  steps: text("steps", { mode: "json" }).$type<BrewStep[]>(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .$onUpdate(() => new Date())
    .notNull(),
  deletedAt: integer("deleted_at", { mode: "timestamp_ms" }),
  methodId: text("method_id")
    .notNull()
    .references(() => method.id, { onDelete: "cascade" }),
  beanId: text("bean_id").references(() => bean.id),
  userId: text("user_id").references(() => user.id),
});
