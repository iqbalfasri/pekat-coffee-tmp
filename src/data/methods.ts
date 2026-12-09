import type { BrewMethodId, BuiltinMethodId, MethodMeta } from "#/lib/types";

export const METHODS: Record<BuiltinMethodId, MethodMeta> = {
  v60: {
    id: "v60",
    label: "V60 Pour Over",
    shortLabel: "V60",
    defaultCoffeeG: 18,
    defaultRatio: 15,
    defaultTempC: 92,
    defaultGrind: "Medium-fine",
    description: "Bersih, aromatik, dan penuh detail.",
  },
  aeropress: {
    id: "aeropress",
    label: "AeroPress",
    shortLabel: "AeroPress",
    defaultCoffeeG: 17,
    defaultRatio: 13,
    defaultTempC: 88,
    defaultGrind: "Fine-medium",
    description: "Cepat, fleksibel, dan mudah dikontrol.",
  },
  "french-press": {
    id: "french-press",
    label: "French Press",
    shortLabel: "French Press",
    defaultCoffeeG: 30,
    defaultRatio: 15,
    defaultTempC: 94,
    defaultGrind: "Coarse",
    description: "Body tebal dengan tekstur yang lembut.",
  },
  "moka-pot": {
    id: "moka-pot",
    label: "Moka Pot",
    shortLabel: "Moka Pot",
    defaultCoffeeG: 18,
    defaultRatio: 10,
    defaultTempC: 95,
    defaultGrind: "Fine",
    description: "Pekat, intens, dan cepat di kompor.",
  },
  "cold-brew": {
    id: "cold-brew",
    label: "Cold Brew",
    shortLabel: "Cold Brew",
    defaultCoffeeG: 60,
    defaultRatio: 10,
    defaultTempC: 20,
    defaultGrind: "Coarse",
    description: "Manis alami dengan keasaman rendah.",
  },
};

export const METHOD_LIST = Object.values(METHODS);

const FALLBACK_METHOD: MethodMeta = {
  id: "custom",
  label: "Metode kustom",
  shortLabel: "Kustom",
  defaultCoffeeG: 18,
  defaultRatio: 15,
  defaultTempC: 92,
  defaultGrind: "Medium",
  description: "",
};

export function resolveMethod(
  methodMap: Record<BrewMethodId, MethodMeta>,
  id: BrewMethodId,
): MethodMeta {
  return methodMap[id] ?? { ...FALLBACK_METHOD, id };
}
