import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext();

async function apiFetch(path, options = {}) {
  const response = await fetch(path, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || 'Algo deu errado.');
  }
  return data;
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const checkUserAuth = async () => {
    try {
      const me = await apiFetch('/api/auth/me');
      setUser(me);
      setIsAuthenticated(true);
      return me;
    } catch {
      setUser(null);
      setIsAuthenticated(false);
      return null;
    } finally {
      setAuthChecked(true);
    }
  };

  useEffect(() => {
    checkUserAuth();
  }, []);

  const login = async (email, password) => {
    const me = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    setUser(me);
    setIsAuthenticated(true);
    return me;
  };

  const logout = async (shouldRedirect = true) => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      if (shouldRedirect) {
        window.location.href = '/login';
      }
    }
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated,
      authChecked,
      login,
      logout,
      checkUserAuth
    }),
    [user, isAuthenticated, authChecked]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
