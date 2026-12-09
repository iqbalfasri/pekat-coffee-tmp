// Bawaan memakai id di data/methods; pengguna bisa menambah id kustom saat runtime.
export type BuiltinMethodId = "v60" | "aeropress" | "french-press" | "moka-pot" | "cold-brew";
export type BrewMethodId = BuiltinMethodId | (string & {});

export type RoastLevel = "Light" | "Medium-Light" | "Medium" | "Medium-Dark" | "Dark";

export type ThemeMode = "system" | "light" | "dark";
export type UnitPreference = "metric" | "imperial";

export interface BrewStep {
  id: string;
  label: string;
  instruction: string;
  durationSec: number;
  targetWaterMl?: number;
}

export interface Recipe {
  id: string;
  name: string;
  method: BrewMethodId;
  description: string;
  bean: string;
  beanId?: string | null;
  origin: string;
  roast: RoastLevel;
  coffeeG: number;
  waterMl: number;
  ratio: number;
  tempC: number;
  grind: string;
  totalSec: number;
  steps: BrewStep[];
  notes: string[];
  favorite: boolean;
  isCustom?: boolean;
}

export interface MethodMeta {
  id: BrewMethodId;
  label: string;
  shortLabel: string;
  defaultCoffeeG: number;
  defaultRatio: number;
  defaultTempC: number;
  defaultGrind: string;
  description: string;
}

export type MethodDraft = Omit<MethodMeta, "id" | "shortLabel">;

export interface TastingProfile {
  acidity: number;
  body: number;
  sweetness: number;
  bitterness: number;
}

export interface BrewLog {
  id: string;
  recipeId: string;
  recipeName: string;
  recipe: Recipe;
  method: BrewMethodId;
  bean: string;
  coffeeG: number;
  waterMl: number;
  ratio: number;
  tempC: number;
  grindRecipe: string;
  grindActual: string;
  timeRecipeSec: number;
  timeActualSec: number;
  brewedAt: string;
  rating: number;
  tasting: TastingProfile;
  notes: string;
}

export interface Settings {
  unit: UnitPreference;
  theme: ThemeMode;
  timerSound: boolean;
  vibration: boolean;
  defaultRatio: number;
  caffeineReminder: {
    enabled: boolean;
    time: string;
  };
}

export interface TimerStepState {
  index: number;
  step: BrewStep;
  remainingSec: number;
  progress: number;
}
