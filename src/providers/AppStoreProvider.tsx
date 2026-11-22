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

import { METHOD_LIST } from "#/data/methods";
import { snapshotRecipe } from "#/lib/brew";
import { applyTheme } from "#/lib/theme";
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

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [hydrated] = useState<boolean>(() => typeof window !== "undefined");
  const [onboarded, setOnboarded] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [customMethods, setCustomMethods] = useState<MethodMeta[]>([]);
  const [brews, setBrews] = useState<BrewLog[]>([]);

  const methods = useMemo(() => [...METHOD_LIST, ...customMethods], [customMethods]);
  const methodMap = useMemo(
    () =>
      Object.fromEntries(methods.map((method) => [method.id, method])) as Record<
        BrewMethodId,
        MethodMeta
      >,
    [methods],
  );

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => applyTheme(settings.theme, media.matches);
    apply();
    if (settings.theme !== "system") return;
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [settings.theme]);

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
