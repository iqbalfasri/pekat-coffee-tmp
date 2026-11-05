import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";

import { SEED_BREWS } from "#/data/brews";
import { SEED_RECIPES } from "#/data/recipes";
import { snapshotRecipe } from "#/lib/brew";
import {
  BREWS_STORAGE_KEY,
  ONBOARDED_STORAGE_KEY,
  RECIPES_STORAGE_KEY,
  SETTINGS_STORAGE_KEY,
  applyTheme,
  readStoredThemeMode,
} from "#/lib/theme";
import type { BrewLog, Recipe, Settings } from "#/lib/types";

export const DEFAULT_SETTINGS: Settings = {
  unit: "metric",
  theme: "system",
  timerSound: true,
  vibration: true,
  defaultRatio: 15,
  caffeineReminder: {
    enabled: false,
    time: "14:00",
  },
};

interface AppStoreValue {
  hydrated: boolean;
  onboarded: boolean;
  settings: Settings;
  recipes: Recipe[];
  brews: BrewLog[];
  lastBrew: BrewLog | null;
  completeOnboarding: () => void;
  updateSettings: (patch: Partial<Settings>) => void;
  saveBrew: (log: BrewLog) => void;
  deleteBrew: (id: string) => void;
  toggleFavorite: (recipeId: string) => void;
  saveRecipe: (recipe: Recipe) => void;
  deleteRecipe: (recipeId: string) => void;
  duplicateRecipe: (recipeId: string) => Recipe | null;
  getRecipe: (recipeId: string) => Recipe | undefined;
  resetAllData: () => void;
}

const AppStoreContext = createContext<AppStoreValue | null>(null);

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function cloneSeeds(): Recipe[] {
  return SEED_RECIPES.map(snapshotRecipe);
}

function readStorage<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function readSettings(): Settings {
  const storedSettings = readStorage<Partial<Settings>>(SETTINGS_STORAGE_KEY);
  const base = storedSettings ?? {};
  return {
    ...DEFAULT_SETTINGS,
    ...base,
    caffeineReminder: {
      ...DEFAULT_SETTINGS.caffeineReminder,
      ...base.caffeineReminder,
    },
  };
}

function readRecipes(): Recipe[] {
  const storedRecipes = readStorage<Recipe[]>(RECIPES_STORAGE_KEY);
  return storedRecipes && storedRecipes.length > 0 ? storedRecipes : cloneSeeds();
}

function readFlag(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function writeStorage(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be full or disabled; the app still works for this session.
  }
}

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [hydrated] = useState<boolean>(() => typeof window !== "undefined");
  const [onboarded, setOnboarded] = useState<boolean>(() => readFlag(ONBOARDED_STORAGE_KEY));
  const [settings, setSettings] = useState<Settings>(readSettings);
  const [recipes, setRecipes] = useState<Recipe[]>(readRecipes);
  const [brews, setBrews] = useState<BrewLog[]>(
    () => readStorage<BrewLog[]>(BREWS_STORAGE_KEY) ?? [...SEED_BREWS],
  );

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(SETTINGS_STORAGE_KEY, settings);
  }, [settings, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(RECIPES_STORAGE_KEY, recipes);
  }, [recipes, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStorage(BREWS_STORAGE_KEY, brews);
  }, [brews, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(ONBOARDED_STORAGE_KEY, String(onboarded));
  }, [onboarded, hydrated]);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const mode = hydrated ? settings.theme : readStoredThemeMode();

    const apply = () => applyTheme(mode, media.matches);
    apply();

    if (mode !== "system") return;

    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [settings.theme, hydrated]);

  const completeOnboarding = useCallback(() => {
    setOnboarded(true);
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((current) => ({
      ...current,
      ...patch,
      caffeineReminder: {
        ...current.caffeineReminder,
        ...patch.caffeineReminder,
      },
    }));
  }, []);

  const saveBrew = useCallback((log: BrewLog) => {
    setBrews((current) => [log, ...current.filter((item) => item.id !== log.id)]);
  }, []);

  const deleteBrew = useCallback((id: string) => {
    setBrews((current) => current.filter((item) => item.id !== id));
  }, []);

  const toggleFavorite = useCallback((recipeId: string) => {
    setRecipes((current) =>
      current.map((recipe) =>
        recipe.id === recipeId ? { ...recipe, favorite: !recipe.favorite } : recipe,
      ),
    );
  }, []);

  const saveRecipe = useCallback((recipe: Recipe) => {
    setRecipes((current) => {
      const exists = current.some((item) => item.id === recipe.id);
      if (exists) {
        return current.map((item) => (item.id === recipe.id ? recipe : item));
      }
      return [recipe, ...current];
    });
  }, []);

  const duplicateRecipe = useCallback(
    (recipeId: string): Recipe | null => {
      const source = recipes.find((recipe) => recipe.id === recipeId);
      if (!source) return null;

      const newId = `custom-${Date.now().toString(36)}`;
      const copy: Recipe = {
        ...snapshotRecipe(source),
        id: newId,
        name: `${source.name} (salinan)`,
        favorite: false,
        isCustom: true,
        steps: source.steps.map((step, index) => ({
          ...step,
          id: `${newId}-step-${index + 1}`,
        })),
      };

      setRecipes((current) => [copy, ...current]);
      return copy;
    },
    [recipes],
  );

  const deleteRecipe = useCallback((recipeId: string) => {
    setRecipes((current) => current.filter((recipe) => recipe.id !== recipeId));
  }, []);

  const getRecipe = useCallback(
    (recipeId: string) => recipes.find((recipe) => recipe.id === recipeId),
    [recipes],
  );

  const resetAllData = useCallback(() => {
    setRecipes(cloneSeeds());
    setBrews([...SEED_BREWS]);
    setSettings(DEFAULT_SETTINGS);
    setOnboarded(false);
  }, []);

  const value = useMemo<AppStoreValue>(
    () => ({
      hydrated,
      onboarded,
      settings,
      recipes,
      brews,
      lastBrew: brews[0] ?? null,
      completeOnboarding,
      updateSettings,
      saveBrew,
      deleteBrew,
      toggleFavorite,
      saveRecipe,
      deleteRecipe,
      duplicateRecipe,
      getRecipe,
      resetAllData,
    }),
    [
      hydrated,
      onboarded,
      settings,
      recipes,
      brews,
      completeOnboarding,
      updateSettings,
      saveBrew,
      deleteBrew,
      toggleFavorite,
      saveRecipe,
      deleteRecipe,
      duplicateRecipe,
      getRecipe,
      resetAllData,
    ],
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore(): AppStoreValue {
  const value = useContext(AppStoreContext);
  if (!value) {
    throw new Error("useAppStore must be used inside AppStoreProvider");
  }
  return value;
}
