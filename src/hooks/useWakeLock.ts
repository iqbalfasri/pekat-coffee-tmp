import { useEffect } from "react";

export function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const nav = navigator as Navigator & {
      wakeLock?: {
        request: (type: "screen") => Promise<{ release: () => Promise<void> }>;
      };
    };
    if (!nav.wakeLock) return;

    let released = false;
    let lock: { release: () => Promise<void> } | null = null;

    void nav.wakeLock
      .request("screen")
      .then((sentinel) => {
        if (released) {
          void sentinel.release();
        } else {
          lock = sentinel;
        }
      })
      .catch(() => undefined);

    return () => {
      released = true;
      if (lock) void lock.release();
    };
  }, [active]);
}
