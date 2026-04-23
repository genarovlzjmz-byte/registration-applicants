import { createContext, useContext, useState, useCallback } from 'react';
import { loginApi } from '../api/authApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('siani_token');
    const userData = localStorage.getItem('siani_user');
    return token && userData ? JSON.parse(userData) : null;
  });

  const login = useCallback(async (credentials) => {
    const { data } = await loginApi(credentials);
    const tokenData = data.data;
    localStorage.setItem('siani_token', tokenData.token);
    localStorage.setItem('siani_user', JSON.stringify(tokenData));
    setUser(tokenData);
    return tokenData;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('siani_token');
    localStorage.removeItem('siani_user');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
