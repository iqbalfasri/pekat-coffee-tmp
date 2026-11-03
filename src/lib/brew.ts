import type { Recipe } from "./types";

const GRIND_ORDER = [
  "Extra fine",
  "Fine",
  "Fine-medium",
  "Medium-fine",
  "Medium",
  "Medium-coarse",
  "Coarse",
];

export const GRIND_OPTIONS = GRIND_ORDER;

export function snapshotRecipe(recipe: Recipe): Recipe {
  return {
    ...recipe,
    steps: recipe.steps.map((step) => ({ ...step })),
    notes: [...recipe.notes],
  };
}

export function withQuickBrew(recipe: Recipe, coffeeG: number, ratio: number): Recipe {
  const waterMl = Math.round(coffeeG * ratio);
  const scale = recipe.waterMl > 0 ? waterMl / recipe.waterMl : 1;

  return {
    ...snapshotRecipe(recipe),
    coffeeG,
    ratio,
    waterMl,
    id: recipe.id,
    steps: recipe.steps.map((step) => ({
      ...step,
      targetWaterMl:
        step.targetWaterMl === undefined ? undefined : Math.round(step.targetWaterMl * scale),
    })),
  };
}

export function grindComparison(
  actual: string,
  original: string,
): "sama" | "lebih halus" | "lebih kasar" | "berbeda" {
  if (actual === original) return "sama";
  const actualIndex = GRIND_ORDER.indexOf(actual);
  const originalIndex = GRIND_ORDER.indexOf(original);
  if (actualIndex === -1 || originalIndex === -1) return "berbeda";
  if (actualIndex < originalIndex) return "lebih halus";
  return "lebih kasar";
}

export function getStepOffsets(recipe: Recipe): number[] {
  const offsets: number[] = [];
  let total = 0;
  for (const step of recipe.steps) {
    offsets.push(total);
    total += step.durationSec;
  }
  return offsets;
}

export function getRecipeTotalSec(recipe: Recipe): number {
  return recipe.steps.reduce((total, step) => total + step.durationSec, 0);
}
