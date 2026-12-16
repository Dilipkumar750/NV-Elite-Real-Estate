import { createContext, useContext, useState, useEffect } from 'react';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('nvelite_admin_token') || null);

  useEffect(() => {
    if (token) {
      const stored = localStorage.getItem('nvelite_admin_data');
      if (stored) {
        try { setAdmin(JSON.parse(stored)); } catch {}
      }
    }
  }, []);

  const login = (adminData, authToken) => {
    setAdmin(adminData);
    setToken(authToken);
    localStorage.setItem('nvelite_admin_token', authToken);
    localStorage.setItem('nvelite_admin_data', JSON.stringify(adminData));
  };

  const logout = () => {
    setAdmin(null);
    setToken(null);
    localStorage.removeItem('nvelite_admin_token');
    localStorage.removeItem('nvelite_admin_data');
  };

  return (
    <AdminAuthContext.Provider value={{ admin, token, login, logout, isLoggedIn: !!token }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
};
