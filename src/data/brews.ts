import type { BrewLog, Recipe, TastingProfile } from "#/lib/types";

import { SEED_RECIPES } from "./recipes";

function snapshot(recipe: Recipe): Recipe {
  return {
    ...recipe,
    steps: recipe.steps.map((item) => ({ ...item })),
    notes: [...recipe.notes],
  };
}

function at(daysAgo: number, hour: number, minute: number): string {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

function makeLog(input: {
  id: string;
  recipeId: string;
  daysAgo: number;
  hour: number;
  minute: number;
  grindActual: string;
  timeActualSec: number;
  rating: number;
  tasting: TastingProfile;
  notes: string;
}): BrewLog {
  const recipe = SEED_RECIPES.find((item) => item.id === input.recipeId);
  if (!recipe) {
    throw new Error(`Seed recipe not found: ${input.recipeId}`);
  }

  return {
    id: input.id,
    recipeId: recipe.id,
    recipeName: recipe.name,
    recipe: snapshot(recipe),
    method: recipe.method,
    bean: recipe.bean,
    coffeeG: recipe.coffeeG,
    waterMl: recipe.waterMl,
    ratio: recipe.ratio,
    tempC: recipe.tempC,
    grindRecipe: recipe.grind,
    grindActual: input.grindActual,
    timeRecipeSec: recipe.totalSec,
    timeActualSec: input.timeActualSec,
    brewedAt: at(input.daysAgo, input.hour, input.minute),
    rating: input.rating,
    tasting: input.tasting,
    notes: input.notes,
  };
}

export const SEED_BREWS: BrewLog[] = [
  makeLog({
    id: "brew-gayo-today",
    recipeId: "v60-gayo-cerah",
    daysAgo: 0,
    hour: 7,
    minute: 12,
    grindActual: "Medium-fine",
    timeActualSec: 172,
    rating: 4,
    tasting: { acidity: 4, body: 2, sweetness: 4, bitterness: 2 },
    notes:
      "Jeruk manis dan melati muncul di awal. Aftertaste bersih, sedikit lebih panjang dari seduhan sebelumnya.",
  }),
  makeLog({
    id: "brew-kintamani-yesterday",
    recipeId: "aeropress-manis-cepat",
    daysAgo: 1,
    hour: 8,
    minute: 5,
    grindActual: "Fine-medium",
    timeActualSec: 118,
    rating: 5,
    tasting: { acidity: 3, body: 4, sweetness: 5, bitterness: 2 },
    notes: "Manis karamel pekat, tekstur seperti sirup. Rasio ini paling pas sejauh ini.",
  }),
  makeLog({
    id: "brew-toraja-2",
    recipeId: "french-press-tubuh-tebal",
    daysAgo: 2,
    hour: 9,
    minute: 20,
    grindActual: "Coarse",
    timeActualSec: 250,
    rating: 5,
    tasting: { acidity: 2, body: 5, sweetness: 4, bitterness: 2 },
    notes:
      "Body tebal, cokelat hitam, dan rempah manis. Press 10 detik lebih lama ternyata membantu.",
  }),
  makeLog({
    id: "brew-flores-3",
    recipeId: "moka-pot-pekat",
    daysAgo: 3,
    hour: 16,
    minute: 40,
    grindActual: "Fine",
    timeActualSec: 285,
    rating: 3,
    tasting: { acidity: 2, body: 4, sweetness: 2, bitterness: 4 },
    notes: "Sedikit pahit karena api terlalu besar di akhir ekstraksi. Perlu angkat lebih cepat.",
  }),
  makeLog({
    id: "brew-v60-flores-5",
    recipeId: "v60-flores-bersih",
    daysAgo: 5,
    hour: 7,
    minute: 35,
    grindActual: "Medium",
    timeActualSec: 178,
    rating: 4,
    tasting: { acidity: 4, body: 2, sweetness: 3, bitterness: 2 },
    notes: "Jeruk segar dan teh hitam. Cangkir ringan yang sangat mudah diminum.",
  }),
  makeLog({
    id: "brew-cold-brew-6",
    recipeId: "cold-brew-16-jam",
    daysAgo: 6,
    hour: 18,
    minute: 10,
    grindActual: "Coarse",
    timeActualSec: 58200,
    rating: 4,
    tasting: { acidity: 1, body: 3, sweetness: 5, bitterness: 2 },
    notes: "Manis alami dan bersih. Encerkan 1:1 dengan air dingin untuk hasil paling segar.",
  }),
  makeLog({
    id: "brew-kerinci-8",
    recipeId: "aeropress-inverted",
    daysAgo: 8,
    hour: 13,
    minute: 25,
    grindActual: "Medium-fine",
    timeActualSec: 156,
    rating: 3,
    tasting: { acidity: 4, body: 3, sweetness: 3, bitterness: 3 },
    notes: "Florals kuat, tetapi sedikit drying di akhir. Coba grind lebih kasar sedikit.",
  }),
  makeLog({
    id: "brew-java-10",
    recipeId: "moka-pot-klasik",
    daysAgo: 10,
    hour: 19,
    minute: 5,
    grindActual: "Fine",
    timeActualSec: 294,
    rating: 4,
    tasting: { acidity: 2, body: 4, sweetness: 3, bitterness: 3 },
    notes: "Kakao dan rempah. Encerkan dengan 60 ml air panas untuk americano yang seimbang.",
  }),
  makeLog({
    id: "brew-gayo-12",
    recipeId: "v60-gayo-cerah",
    daysAgo: 12,
    hour: 7,
    minute: 2,
    grindActual: "Medium-fine",
    timeActualSec: 161,
    rating: 5,
    tasting: { acidity: 4, body: 3, sweetness: 5, bitterness: 1 },
    notes: "Manis madu dan melati. Salah satu cangkir paling bersih yang pernah dibuat.",
  }),
];
