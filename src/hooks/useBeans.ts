import { useCallback, useEffect, useRef, useState } from "react";

import { createBeanFn, deleteBeanFn, listBeansFn } from "#/functions/bean.functions";
import type { BeanInput, BeanRow } from "#/lib/contract/bean";
import { useAuth } from "#/providers/AuthProvider";

export function useBeans() {
  const { session } = useAuth();
  const sessionId = session?.user.id ?? null;
  const [beans, setBeans] = useState<BeanRow[]>([]);
  const [settledFor, setSettledFor] = useState<string | null>(null);
  const [errorFor, setErrorFor] = useState<string | null>(null);
  const loadAttempt = useRef(0);

  const loadBeans = useCallback(() => {
    if (!sessionId) {
      loadAttempt.current += 1;
      return;
    }

    const attempt = loadAttempt.current + 1;
    loadAttempt.current = attempt;

    listBeansFn()
      .then((rows) => {
        if (loadAttempt.current !== attempt) return rows;
        setBeans(rows);
        setErrorFor(null);
        return rows;
      })
      .catch((error: unknown) => {
        if (loadAttempt.current !== attempt) return;
        console.error("Gagal memuat bean:", error);
        setErrorFor(sessionId);
      })
      .finally(() => {
        if (loadAttempt.current !== attempt) return;
        setSettledFor(sessionId);
      });
  }, [sessionId]);

  useEffect(() => {
    loadBeans();
    return () => {
      loadAttempt.current += 1;
    };
  }, [loadBeans]);

  const hasLoaded = settledFor === sessionId;
  const loadError = errorFor === sessionId;

  const reload = useCallback(() => {
    setSettledFor(null);
    setErrorFor(null);
    loadBeans();
  }, [loadBeans]);

  const createBean = useCallback(async (input: BeanInput) => {
    const created = await createBeanFn({ data: input });
    setBeans((current) => [created, ...current]);
    return created;
  }, []);

  const deleteBean = useCallback(async (id: string) => {
    await deleteBeanFn({ data: { id } });
    setBeans((current) => current.filter((bean) => bean.id !== id));
  }, []);

  return {
    beans: hasLoaded ? beans : [],
    loading: sessionId !== null && !hasLoaded && !loadError,
    hasLoaded,
    loadError,
    reload,
    createBean,
    deleteBean,
  };
}
