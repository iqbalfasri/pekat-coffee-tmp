import type { UnitPreference } from "./types";

const pad = (value: number) => String(value).padStart(2, "0");

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function formatTimer(totalSec: number): string {
  const safe = Math.max(0, Math.ceil(totalSec));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }

  return `${minutes}:${pad(seconds)}`;
}

export function formatDurationLong(totalSec: number): string {
  const safe = Math.max(0, Math.round(totalSec));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  if (hours > 0) {
    return `${hours} jam ${minutes} mnt`;
  }

  if (minutes > 0 && seconds > 0) {
    return `${minutes} mnt ${seconds} dtk`;
  }

  if (minutes > 0) {
    return `${minutes} mnt`;
  }

  return `${seconds} dtk`;
}

export function formatDurationCompact(totalSec: number): string {
  const safe = Math.max(0, Math.round(totalSec));
  if (safe >= 3600) {
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60);
    return minutes > 0 ? `${hours}j ${minutes}m` : `${hours}j`;
  }
  return `${Math.floor(safe / 60)}:${pad(safe % 60)}`;
}

export function formatRatio(ratio: number): string {
  return Number.isInteger(ratio) ? `1:${ratio}` : `1:${ratio.toFixed(1)}`;
}

export function waterFor(coffeeG: number, ratio: number): number {
  return Math.round(coffeeG * ratio);
}

export function toLocalDateKey(iso: string): string {
  const date = new Date(iso);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function startOfDay(date = new Date()): Date {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

export function isWithinPeriod(iso: string, period: "day" | "week" | "month"): boolean {
  const date = new Date(iso);
  const now = new Date();
  const start = startOfDay(now);

  if (period === "day") {
    return date >= start;
  }

  if (period === "week") {
    const weekStart = new Date(start);
    weekStart.setDate(weekStart.getDate() - 6);
    return date >= weekStart;
  }

  const monthStart = new Date(start);
  monthStart.setDate(monthStart.getDate() - 29);
  return date >= monthStart;
}

export function formatDateGroup(iso: string): string {
  const date = startOfDay(new Date(iso));
  const today = startOfDay();
  const difference = Math.round((today.getTime() - date.getTime()) / (24 * 60 * 60 * 1000));

  if (difference === 0) return "Hari ini";
  if (difference === 1) return "Kemarin";

  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "short",
  }).format(date);
}

export function formatBrewDate(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(new Date(iso))
    .replace(".", ":");
}

export function formatHomeDate(date = new Date()): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

export function formatTimeOfDay(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(new Date(iso))
    .replace(".", ":");
}

interface FormattedMeasure {
  value: string;
  unit: string;
}

export function formatWeightParts(grams: number, unit: UnitPreference): FormattedMeasure {
  if (unit === "imperial") {
    const ounces = grams * 0.035274;
    return {
      value: ounces >= 10 ? ounces.toFixed(1) : ounces.toFixed(2),
      unit: "oz",
    };
  }

  return { value: String(Math.round(grams)), unit: "g" };
}

export function formatVolumeParts(milliliters: number, unit: UnitPreference): FormattedMeasure {
  if (unit === "imperial") {
    return {
      value: (milliliters * 0.033814).toFixed(1),
      unit: "fl oz",
    };
  }

  return { value: String(Math.round(milliliters)), unit: "ml" };
}

export function formatWeight(grams: number, unit: UnitPreference): string {
  const parts = formatWeightParts(grams, unit);
  return `${parts.value} ${parts.unit}`;
}

export function formatVolume(milliliters: number, unit: UnitPreference): string {
  const parts = formatVolumeParts(milliliters, unit);
  return `${parts.value} ${parts.unit}`;
}

export function parseTimeInput(value: string): number | null {
  const clean = value.trim().replace(/\s+/g, "");
  if (!clean) return null;

  const segments = clean.split(":").map((segment) => Number(segment));
  if (segments.some((segment) => Number.isNaN(segment) || segment < 0)) {
    return null;
  }

  if (segments.length === 1) {
    return Math.round(segments[0]);
  }

  if (segments.length === 2) {
    return Math.round(segments[0] * 60 + segments[1]);
  }

  if (segments.length === 3) {
    return Math.round(segments[0] * 3600 + segments[1] * 60 + segments[2]);
  }

  return null;
}

export function greetingForHour(hour = new Date().getHours()): string {
  if (hour < 11) return "Selamat pagi";
  if (hour < 15) return "Selamat siang";
  if (hour < 19) return "Selamat sore";
  return "Selamat malam";
}
