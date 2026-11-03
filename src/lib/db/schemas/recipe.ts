import { sql } from "drizzle-orm";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { method } from "./method";

export const recipe = sqliteTable("recipe", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  shortName: text("short_name").notNull(),
  description: text("description"),
  defaultCoffeeG: integer("default_coffee_g"),
  defaultWaterMl: integer("default_water_ml"),
  defaultTempC: integer("default_temp_c"),
  defaultGrind: text("default_grind_c"),
  totalSec: integer("total_sec"),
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
});
