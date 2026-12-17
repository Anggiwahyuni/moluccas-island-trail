import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { authenticate } from "@/lib/demo-accounts";
import { STORAGE_KEYS, readStorage, removeStorage, writeStorage } from "@/lib/storage";
import type { SessionUser } from "@/types";

interface AuthContextValue {
  user: SessionUser | null;
  /** true setelah sesi dibaca dari LocalStorage di browser. */
  ready: boolean;
  login: (email: string, password: string) => SessionUser | null;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUser(readStorage<SessionUser | null>(STORAGE_KEYS.session, null));
    setReady(true);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const found = authenticate(email, password);
    if (found) {
      writeStorage(STORAGE_KEYS.session, found);
      setUser(found);
    }
    return found;
  }, []);

  const logout = useCallback(() => {
    removeStorage(STORAGE_KEYS.session);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, ready, login, logout }), [user, ready, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam AuthProvider");
  return ctx;
}
