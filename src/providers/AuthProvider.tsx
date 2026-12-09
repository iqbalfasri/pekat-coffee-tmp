import { createContext, lazy, Suspense, useCallback, useContext, useState } from "react";
import type { ReactNode } from "react";

import { authClient } from "#/lib/auth";

const AuthFlow = lazy(() => import("./AuthFlow").then((module) => ({ default: module.AuthFlow })));

type SessionData = typeof authClient.$Infer.Session | null;

interface AuthContextValue {
  session: SessionData;
  ready: boolean;
  openAuth: () => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);

  const openAuth = useCallback(() => setOpen(true), []);
  const closeAuth = useCallback(() => setOpen(false), []);

  const signOut = useCallback(async () => {
    await authClient.signOut();
  }, []);

  return (
    <AuthContext.Provider value={{ session, ready: !isPending, openAuth, signOut }}>
      {children}
      {open ? (
        <Suspense fallback={null}>
          <AuthFlow onClose={closeAuth} />
        </Suspense>
      ) : null}
    </AuthContext.Provider>
  );
}
