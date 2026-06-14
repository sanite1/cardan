import { createContext, useContext, useState, type ReactNode } from 'react';
import { isApiMode, apiLogin, clearToken, getToken } from '@/lib/content/api';

// Authentication for the admin. In API mode `login` POSTs to the backend and
// stores a real JWT; otherwise it falls back to a local demo check. Either way
// the rest of the admin (RequireAuth, useAuth) is unchanged.

const SESSION_KEY = 'cardan:admin:session';
const DEMO = { user: 'admin', pass: 'cardan2026' };

type AuthValue = {
  authed: boolean;
  user: string | null;
  login: (user: string, pass: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(() => {
    try {
      // In API mode a session is only valid if we still hold a token.
      if (isApiMode && !getToken()) return null;
      return localStorage.getItem(SESSION_KEY);
    } catch {
      return null;
    }
  });

  async function login(u: string, p: string): Promise<boolean> {
    const name = u.trim();
    let ok: boolean;
    if (isApiMode) {
      ok = (await apiLogin(name, p)) !== null;
    } else {
      await new Promise((r) => setTimeout(r, 350));
      ok = name.toLowerCase() === DEMO.user && p === DEMO.pass;
    }
    if (ok) {
      localStorage.setItem(SESSION_KEY, name);
      setUser(name);
    }
    return ok;
  }

  function logout() {
    clearToken();
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ authed: !!user, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}

export const DEMO_CREDENTIALS = DEMO;
