import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

const setHeader = (token) => {
  api.defaults.headers.common.Authorization = `Bearer ${token}`;
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));

  // stay logged in after a page refresh
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    setHeader(token);
    api.get('/auth/me')
      .then((res) => setUser(res.data.user || res.data))
      .catch(() => localStorage.removeItem('token'))
      .finally(() => setLoading(false));
  }, []);

  const login = ({ token, user }) => {
    localStorage.setItem('token', token);
    setHeader(token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common.Authorization;
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}