import { createContext, useContext, useState, useEffect } from 'react';
import { authDB, mahasiswaDB, dosenDB } from '../data/mockDatabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem('asinetkw_user');
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);
      loadProfile(u);
    }
    setLoading(false);
  }, []);

  function loadProfile(u) {
    if (u.role === 'mahasiswa') {
      setProfile(mahasiswaDB.getByUserId(u.id));
    } else if (u.role === 'dosen') {
      setProfile(dosenDB.getByUserId(u.id));
    } else {
      setProfile(null);
    }
  }

  function login(email, password) {
    const u = authDB.login(email, password);
    if (!u) return { success: false, message: 'Email atau password salah.' };
    sessionStorage.setItem('asinetkw_user', JSON.stringify(u));
    setUser(u);
    loadProfile(u);
    return { success: true, role: u.role };
  }

  function logout() {
    sessionStorage.removeItem('asinetkw_user');
    setUser(null);
    setProfile(null);
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
