import { useEffect, useRef } from "react";

import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";

const REMINDER_WINDOW_MS = 60 * 60 * 1000;

/**
 * In-session caffeine reminder. Nudges while app is open; resets on reload.
 */
export function CaffeineReminderWatcher() {
  const { hydrated, settings } = useAppStore();
  const { showToast } = useToast();
  const lastReminderKeyRef = useRef<string | null>(null);
  const enabled = settings.caffeineReminder.enabled;
  const time = settings.caffeineReminder.time;

  useEffect(() => {
    if (!hydrated || !enabled) return;
    if (!/^\d{2}:\d{2}$/.test(time)) return;

    const [hour, minute] = time.split(":").map(Number);
    if (
      !Number.isInteger(hour) ||
      !Number.isInteger(minute) ||
      hour < 0 ||
      hour > 23 ||
      minute < 0 ||
      minute > 59
    ) {
      return;
    }

    const check = () => {
      const now = new Date();
      const target = new Date(now);
      target.setHours(hour, minute, 0, 0);

      const elapsed = now.getTime() - target.getTime();
      if (elapsed < 0 || elapsed > REMINDER_WINDOW_MS) return;

      const dayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}-${time}`;
      if (lastReminderKeyRef.current === dayKey) return;
      lastReminderKeyRef.current = dayKey;

      showToast("Waktunya jeda kopi. Nikmati satu cangkir dengan sadar.", {
        variant: "info",
        duration: 7000,
      });
    };

    check();
    const interval = window.setInterval(check, 60_000);
    return () => window.clearInterval(interval);
  }, [enabled, hydrated, showToast, time]);

  return null;
}
