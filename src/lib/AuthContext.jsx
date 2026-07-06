import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authChecked, setAuthChecked] = useState(true);
  const [appPublicSettings, setAppPublicSettings] = useState(null);

  useEffect(() => {
    try {
      const storedUser = window.localStorage.getItem('local-auth-user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Unable to restore local auth state:', error);
    }
  }, []);

  const persistUser = (nextUser) => {
    window.localStorage.setItem('local-auth-user', JSON.stringify(nextUser));
  };

  const checkAppState = async () => {
    setIsLoadingPublicSettings(false);
    setAuthError(null);
    setAuthChecked(true);
    return true;
  };

  const checkUserAuth = async () => {
    setIsLoadingAuth(false);
    setAuthChecked(true);
    return user;
  };

  const login = async (email, password) => {
    if (!email || !password) {
      throw new Error('Please enter your email and password.');
    }

    const nextUser = { email, name: email.split('@')[0] };
    persistUser(nextUser);
    setUser(nextUser);
    setIsAuthenticated(true);
    setAuthError(null);
    return nextUser;
  };

  const register = async (email, password) => {
    if (!email || !password) {
      throw new Error('Please enter your email and password.');
    }

    const nextUser = { email, name: email.split('@')[0] };
    persistUser(nextUser);
    setUser(nextUser);
    setIsAuthenticated(true);
    setAuthError(null);
    return nextUser;
  };

  const logout = (shouldRedirect = true) => {
    setUser(null);
    setIsAuthenticated(false);
    window.localStorage.removeItem('local-auth-user');
    if (shouldRedirect) {
      window.location.href = '/login';
    }
  };

  const navigateToLogin = () => {
    window.location.href = '/login';
  };

  const value = useMemo(() => ({
    user,
    isAuthenticated,
    isLoadingAuth,
    isLoadingPublicSettings,
    authError,
    appPublicSettings,
    authChecked,
    logout,
    navigateToLogin,
    checkUserAuth,
    checkAppState,
    login,
    register
  }), [user, isAuthenticated, isLoadingAuth, isLoadingPublicSettings, authError, appPublicSettings, authChecked]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
