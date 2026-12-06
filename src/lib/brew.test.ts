import { describe, expect, it } from "vitest";

import { getStepOffsets, withQuickBrew } from "./brew";
import type { Recipe } from "./types";

const recipe: Recipe = {
  id: "v60-test",
  name: "V60 Test",
  method: "v60",
  description: "",
  bean: "",
  beanId: null,
  origin: "",
  roast: "Medium",
  coffeeG: 15,
  waterMl: 250,
  ratio: 15,
  tempC: 92,
  grind: "Medium-fine",
  totalSec: 120,
  steps: [
    { id: "s1", label: "Bloom", instruction: "", durationSec: 30, targetWaterMl: 50 },
    { id: "s2", label: "Pour", instruction: "", durationSec: 60 },
    { id: "s3", label: "Drawdown", instruction: "", durationSec: 30 },
  ],
  notes: [],
  favorite: false,
};

describe("getStepOffsets", () => {
  it("returns cumulative start offsets", () => {
    expect(getStepOffsets(recipe)).toEqual([0, 30, 90]);
  });
});

describe("withQuickBrew", () => {
  it("scales target water to the new dose", () => {
    const quick = withQuickBrew(recipe, 18, 15);
    expect(quick.waterMl).toBe(270);
    expect(quick.steps[0].targetWaterMl).toBe(54);
    expect(quick.steps[1].targetWaterMl).toBeUndefined();
  });
});
