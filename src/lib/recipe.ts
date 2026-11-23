import type { RecipeInput, RecipeRow } from "#/lib/contract/recipe";
import type { BrewStep, Recipe, RoastLevel } from "#/lib/types";

const ROAST_LEVELS: RoastLevel[] = ["Light", "Medium-Light", "Medium", "Medium-Dark", "Dark"];

function parseRoast(value: string | null | undefined): RoastLevel {
  return ROAST_LEVELS.includes(value as RoastLevel) ? (value as RoastLevel) : "Medium";
}

function parseNotes(value: string | null): string[] {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed.filter((note): note is string => typeof note === "string");
    }
  } catch {
    // Legacy rows may store notes as comma-separated text.
  }

  return value
    .split(",")
    .map((note) => note.trim())
    .filter(Boolean);
}

export function toRecipe(row: RecipeRow): Recipe {
  const coffeeG = row.defaultCoffeeG ?? 0;
  const waterMl = row.defaultWaterMl ?? 0;

  return {
    id: row.id,
    name: row.name,
    method: row.method.slug,
    description: row.description ?? "",
    bean: row.bean?.name ?? "",
    beanId: row.beanId ?? null,
    origin: row.bean?.origin ?? "",
    roast: parseRoast(row.bean?.roast),
    coffeeG,
    waterMl,
    ratio: row.ratio ?? (coffeeG > 0 ? Math.round(waterMl / coffeeG) : 0),
    tempC: row.defaultTempC ?? 0,
    grind: row.defaultGrind ?? "",
    totalSec: row.totalSec ?? 0,
    steps: row.steps ?? [],
    notes: parseNotes(row.notes),
    favorite: row.favorite ?? false,
    isCustom: true,
  };
}

export function recipeSlug(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function withStepIds(name: string, steps: BrewStep[]): BrewStep[] {
  const prefix = recipeSlug(name) || "resep";

  return steps.map((step, index) => ({
    ...step,
    id: `${prefix}-${index}`,
  }));
}

export function toRecipeInput(recipe: Recipe, methodId: string): RecipeInput {
  return {
    name: recipe.name,
    shortName: recipe.name,
    description: recipe.description,
    beanId: recipe.beanId ?? null,
    ratio: recipe.ratio,
    defaultCoffeeG: recipe.coffeeG,
    defaultWaterMl: recipe.waterMl,
    defaultTempC: recipe.tempC,
    defaultGrind: recipe.grind,
    totalSec: recipe.totalSec,
    favorite: recipe.favorite,
    notes: JSON.stringify(recipe.notes),
    steps: withStepIds(recipe.name, recipe.steps),
    methodId,
  };
}
