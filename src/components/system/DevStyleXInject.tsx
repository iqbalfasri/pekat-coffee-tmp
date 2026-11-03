import { useEffect } from "react";

export function DevStyleXInject() {
  useEffect(() => {
    if (import.meta.env.DEV) {
      // @ts-ignore
      import("virtual:stylex:css-only");
    }
  }, []);

  if (!import.meta.env.DEV) return null;

  return <link rel="stylesheet" href="/virtual:stylex.css" />;
}
