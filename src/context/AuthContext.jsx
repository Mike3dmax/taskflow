import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('taskflow_auth');
      return saved ? JSON.parse(saved) : { role: 'user', name: 'Guest', avatar: null, isAuthenticated: false };
    } catch { return { role: 'user', name: 'Guest', avatar: null, isAuthenticated: false }; }
  });

  const login = (role = 'user') => {
    const userData = { role, name: role === 'admin' ? 'Alex Chen' : 'Jamie Smith', avatar: null, isAuthenticated: true };
    setUser(userData);
    localStorage.setItem('taskflow_auth', JSON.stringify(userData));
  };

  const logout = () => {
    const guest = { role: 'user', name: 'Guest', avatar: null, isAuthenticated: false };
    setUser(guest);
    localStorage.setItem('taskflow_auth', JSON.stringify(guest));
  };

  const switchRole = (role) => {
    const updated = { ...user, role };
    setUser(updated);
    localStorage.setItem('taskflow_auth', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
