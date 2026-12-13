import { createContext, useContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('pathpilot_user', null);

  const login = useCallback(
    ({ name, email, role, targetTrack }) => {
      setUser({
        name: name.trim(),
        email: email.trim(),
        role: role || 'Student / Developer',
        targetTrack: targetTrack || 'frontend-architect',
        signedInAt: new Date().toLocaleDateString(),
      });
    },
    [setUser]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user?.name),
      login,
      logout,
    }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};