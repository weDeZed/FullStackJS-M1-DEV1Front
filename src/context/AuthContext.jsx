import { createContext, useContext, useMemo, useState, useEffect } from 'react';
import { api } from '../lib/api';

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const isAuth = !!token;

  useEffect(() => {
    // si le token est retiré ailleurs
    const handler = () => setToken(localStorage.getItem('token'));
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const value = useMemo(() => ({
    isAuth,
    token,
    login: async (email, password) => {
      const { token } = await api.login({ email, password });
      setToken(token);
    },
    logout: () => {
      api.logout();
      setToken(null);
    },
  }), [isAuth, token]);

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
