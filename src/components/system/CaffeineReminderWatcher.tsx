import { useEffect } from "react";

import { useAppStore } from "#/providers/AppStoreProvider";
import { useToast } from "#/providers/ToastProvider";

const LAST_REMINDER_KEY = "pekat-coffee:caffeine-reminder:last";
const REMINDER_WINDOW_MS = 60 * 60 * 1000;

/**
 * Local-only caffeine reminder. Pekat Coffee has no server or notification worker,
 * so this gently nudges while the app is open and never repeats on the same day.
 */
export function CaffeineReminderWatcher() {
  const { hydrated, settings } = useAppStore();
  const { showToast } = useToast();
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
      try {
        if (window.localStorage.getItem(LAST_REMINDER_KEY) === dayKey) return;
        window.localStorage.setItem(LAST_REMINDER_KEY, dayKey);
      } catch {
        // If storage is unavailable, still show the reminder this session.
      }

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
