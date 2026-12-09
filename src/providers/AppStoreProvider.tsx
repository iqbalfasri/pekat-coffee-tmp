import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { METHOD_LIST } from "#/data/methods";
import { snapshotRecipe } from "#/lib/brew";
import type { BrewLog, BrewMethodId, MethodDraft, MethodMeta, Recipe, Settings } from "#/lib/types";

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

const STORAGE_KEY = "pekat:v1";

interface PersistedState {
  onboarded: boolean;
  settings: Settings;
  customMethods: MethodMeta[];
}

function loadPersistedState(): PersistedState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const customMethods = Array.isArray(parsed.customMethods)
      ? parsed.customMethods.filter(
          (method): method is MethodMeta =>
            typeof method?.id === "string" && typeof method?.label === "string",
        )
      : [];

    return {
      onboarded: parsed.onboarded === true,
      settings: {
        ...DEFAULT_SETTINGS,
        ...parsed.settings,
        caffeineReminder: {
          ...DEFAULT_SETTINGS.caffeineReminder,
          ...parsed.settings?.caffeineReminder,
        },
      },
      customMethods,
    };
  } catch {
    return null;
  }
}

interface AppStoreValue {
  hydrated: boolean;
  onboarded: boolean;
  settings: Settings;
  recipes: Recipe[];
  brews: BrewLog[];
  lastBrew: BrewLog | null;
  customMethods: MethodMeta[];
  methods: MethodMeta[];
  methodMap: Record<BrewMethodId, MethodMeta>;
  completeOnboarding: () => void;
  updateSettings: (patch: Partial<Settings>) => void;
  addMethod: (draft: MethodDraft) => MethodMeta;
  deleteMethod: (id: BrewMethodId) => void;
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

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [customMethods, setCustomMethods] = useState<MethodMeta[]>([]);
  const [brews, setBrews] = useState<BrewLog[]>([]);

  useEffect(() => {
    const persisted = loadPersistedState();
    // localStorage is only readable after mount, so SSR must keep the defaults.
    /* oxlint-disable react/set-state-in-effect */
    if (persisted) {
      setOnboarded(persisted.onboarded);
      setSettings(persisted.settings);
      setCustomMethods(persisted.customMethods);
    }
    setHydrated(true);
    /* oxlint-enable react/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ onboarded, settings, customMethods }),
      );
    } catch {
      // Storage unavailable (private mode, quota). Settings just won't persist.
    }
  }, [hydrated, onboarded, settings, customMethods]);

  const methods = useMemo(() => [...METHOD_LIST, ...customMethods], [customMethods]);
  const methodMap = useMemo(() => {
    const map: Record<string, MethodMeta> = {};
    for (const method of methods) map[method.id] = method;
    return map;
  }, [methods]);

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

  const addMethod = useCallback((draft: MethodDraft): MethodMeta => {
    const label = draft.label.trim();
    const method: MethodMeta = {
      ...draft,
      id: `custom-${Date.now().toString(36)}`,
      label,
      shortLabel: label,
      description: draft.description.trim(),
    };
    setCustomMethods((current) => [...current, method]);
    return method;
  }, []);

  const deleteMethod = useCallback((id: BrewMethodId) => {
    setCustomMethods((current) => current.filter((method) => method.id !== id));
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
      if (exists) return current.map((item) => (item.id === recipe.id ? recipe : item));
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
        steps: source.steps.map((step, index) => ({ ...step, id: `${newId}-step-${index + 1}` })),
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
    setRecipes([]);
    setBrews([]);
    setCustomMethods([]);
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
      customMethods,
      methods,
      methodMap,
      completeOnboarding,
      updateSettings,
      addMethod,
      deleteMethod,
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
      customMethods,
      methods,
      methodMap,
      completeOnboarding,
      updateSettings,
      addMethod,
      deleteMethod,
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
  if (!value) throw new Error("useAppStore must be used inside AppStoreProvider");
  return value;
}
