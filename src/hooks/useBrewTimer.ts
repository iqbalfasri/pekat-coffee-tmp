import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { playFinishChime, playStepChime, vibrate } from "../lib/feedback";
import { clamp } from "../lib/format";
import type { BrewStep, Recipe } from "../lib/types";

export type TimerStatus = "ready" | "running" | "paused" | "finished";

interface UseBrewTimerOptions {
  recipe: Recipe;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  onFinish?: (elapsedSec: number) => void;
}

interface BrewTimer {
  status: TimerStatus;
  elapsedSec: number;
  remainingSec: number;
  totalSec: number;
  progress: number;
  currentStepIndex: number;
  activeStep: BrewStep;
  nextStep: BrewStep | null;
  stepRemainingSec: number;
  stepProgress: number;
  targetWaterMl: number | null;
  start: () => void;
  pause: () => void;
  resume: () => void;
  toggle: () => void;
  skip: () => void;
  reset: () => void;
}

export function useBrewTimer({
  recipe,
  soundEnabled,
  vibrationEnabled,
  onFinish,
}: UseBrewTimerOptions): BrewTimer {
  const totalSec = useMemo(
    () => recipe.steps.reduce((total, step) => total + step.durationSec, 0),
    [recipe],
  );

  const offsets = useMemo(() => {
    const result: number[] = [];
    let total = 0;
    for (const step of recipe.steps) {
      result.push(total);
      total += step.durationSec;
    }
    return result;
  }, [recipe]);

  const [status, setStatus] = useState<TimerStatus>("ready");
  const [elapsedMs, setElapsedMs] = useState(0);
  const elapsedRef = useRef(0);
  const startedAtRef = useRef<number | null>(null);
  const previousStepRef = useRef(0);
  const finishNotifiedRef = useRef(false);

  const recipeKey = `${recipe.id}:${recipe.coffeeG}:${recipe.ratio}:${recipe.steps
    .map((step) => step.durationSec)
    .join("-")}`;

  useEffect(() => {
    setStatus("ready");
    setElapsedMs(0);
    elapsedRef.current = 0;
    startedAtRef.current = null;
    previousStepRef.current = 0;
    finishNotifiedRef.current = false;
  }, [recipeKey]);

  useEffect(() => {
    if (status !== "running") return;

    const tick = () => {
      if (startedAtRef.current === null) {
        startedAtRef.current = performance.now() - elapsedRef.current;
      }
      const nextMs = performance.now() - startedAtRef.current;
      const totalMs = totalSec * 1000;

      if (nextMs >= totalMs) {
        elapsedRef.current = totalMs;
        setElapsedMs(totalMs);
        setStatus("finished");
        startedAtRef.current = null;
        return;
      }

      elapsedRef.current = nextMs;
      setElapsedMs(nextMs);
    };

    tick();
    const interval = window.setInterval(tick, 200);
    return () => window.clearInterval(interval);
  }, [status, totalSec]);

  const elapsedSec = elapsedMs / 1000;

  const currentStepIndex = useMemo(() => {
    if (recipe.steps.length === 0) return 0;
    let index = 0;
    for (let i = 0; i < offsets.length; i += 1) {
      if (elapsedSec >= offsets[i]) index = i;
    }
    return Math.min(index, recipe.steps.length - 1);
  }, [elapsedSec, offsets, recipe.steps.length]);

  const activeStep = recipe.steps[currentStepIndex] ?? recipe.steps[0];
  const nextStep = recipe.steps[currentStepIndex + 1] ?? null;
  const stepStart = offsets[currentStepIndex] ?? 0;
  const stepEnd = stepStart + (activeStep?.durationSec ?? totalSec);
  const stepRemainingSec = Math.max(0, Math.ceil(stepEnd - elapsedSec));
  const stepProgress = clamp(
    (elapsedSec - stepStart) / Math.max(1, activeStep?.durationSec ?? 1),
    0,
    1,
  );
  const remainingSec = Math.max(0, Math.ceil(totalSec - elapsedSec));
  const progress = clamp(totalSec > 0 ? elapsedSec / totalSec : 0, 0, 1);

  useEffect(() => {
    if (status === "running" && currentStepIndex > previousStepRef.current) {
      if (soundEnabled) playStepChime();
      if (vibrationEnabled) vibrate([25, 45, 25]);
    }
    previousStepRef.current = currentStepIndex;
  }, [currentStepIndex, status, soundEnabled, vibrationEnabled]);

  useEffect(() => {
    if (status !== "finished" || finishNotifiedRef.current) return;
    finishNotifiedRef.current = true;
    if (soundEnabled) playFinishChime();
    if (vibrationEnabled) vibrate([60, 60, 60, 60, 120]);
    onFinish?.(elapsedRef.current / 1000);
  }, [status, soundEnabled, vibrationEnabled, onFinish]);

  const start = useCallback(() => {
    finishNotifiedRef.current = false;
    elapsedRef.current = 0;
    setElapsedMs(0);
    setStatus("running");
    startedAtRef.current = performance.now();
    previousStepRef.current = 0;
  }, []);

  const pause = useCallback(() => {
    if (status !== "running") return;
    if (startedAtRef.current !== null) {
      const nextMs = performance.now() - startedAtRef.current;
      elapsedRef.current = nextMs;
      setElapsedMs(nextMs);
    }
    setStatus("paused");
    startedAtRef.current = null;
  }, [status]);

  const resume = useCallback(() => {
    if (status !== "paused") return;
    startedAtRef.current = performance.now() - elapsedRef.current;
    setStatus("running");
  }, [status]);

  const toggle = useCallback(() => {
    if (status === "running") {
      pause();
      return;
    }
    if (status === "paused") {
      resume();
      return;
    }
    start();
  }, [pause, resume, start, status]);

  const finishNow = useCallback(() => {
    elapsedRef.current = totalSec * 1000;
    setElapsedMs(totalSec * 1000);
    setStatus("finished");
    startedAtRef.current = null;
  }, [totalSec]);

  const skip = useCallback(() => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex >= recipe.steps.length) {
      finishNow();
      return;
    }
    const nextOffset = (offsets[nextIndex] ?? totalSec) * 1000;
    elapsedRef.current = nextOffset;
    setElapsedMs(nextOffset);
    if (status === "running") {
      startedAtRef.current = performance.now() - nextOffset;
    }
    if (status === "finished") {
      setStatus("paused");
    }
  }, [currentStepIndex, finishNow, offsets, recipe.steps.length, status, totalSec]);

  const reset = useCallback(() => {
    elapsedRef.current = 0;
    setElapsedMs(0);
    setStatus("ready");
    startedAtRef.current = null;
    previousStepRef.current = 0;
    finishNotifiedRef.current = false;
  }, []);

  return {
    status,
    elapsedSec,
    remainingSec,
    totalSec,
    progress,
    currentStepIndex,
    activeStep,
    nextStep,
    stepRemainingSec,
    stepProgress,
    targetWaterMl: activeStep?.targetWaterMl ?? null,
    start,
    pause,
    resume,
    toggle,
    skip,
    reset,
  };
}
