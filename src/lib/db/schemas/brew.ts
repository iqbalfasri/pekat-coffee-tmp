import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import type { Recipe, TastingProfile } from "#/lib/types";

import { user } from "./auth-schema";
import { recipe } from "./recipe";

export const brew = sqliteTable("brew", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  recipeId: text("recipe_id")
    .notNull()
    .references(() => recipe.id, { onDelete: "cascade" }),
  userId: text("user_id").references(() => user.id, { onDelete: "cascade" }),
  recipeName: text("recipe_name").notNull(),
  method: text("method").notNull(),
  bean: text("bean").notNull().default(""),
  coffeeG: integer("coffee_g").notNull(),
  waterMl: integer("water_ml").notNull(),
  ratio: integer("ratio").notNull(),
  tempC: integer("temp_c").notNull(),
  grindRecipe: text("grind_recipe").notNull(),
  grindActual: text("grind_actual").notNull(),
  timeRecipeSec: integer("time_recipe_sec").notNull(),
  timeActualSec: integer("time_actual_sec").notNull(),
  brewedAt: integer("brewed_at", { mode: "timestamp_ms" }).notNull(),
  rating: integer("rating").notNull(),
  tasting: text("tasting", { mode: "json" }).$type<TastingProfile>().notNull(),
  notes: text("notes").notNull().default(""),
  recipeSnapshot: text("recipe_snapshot", { mode: "json" }).$type<Recipe>().notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .$onUpdate(() => new Date())
    .notNull(),
  deletedAt: integer("deleted_at", { mode: "timestamp_ms" }),
});
