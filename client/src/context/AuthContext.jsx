import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  getCurrentUser, loginUser, logoutUser, registerUser, registerUnauthorizedHandler,
} from '../services/api.js';
import { AuthContext } from '../hooks/useAuth.js';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      setUser(null);
      toast.error('Your session expired. Please sign in again.', {
        id: 'session-expired',
      });
    });
  }, []);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const result = await getCurrentUser();
        if (isMounted) {
          setUser(result.data.data.user);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsAuthLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (form) => {
    const result = await loginUser(form);
    setUser(result.data.data.user);
    return result.data.data.user;
  };

  const register = async (form) => {
    const result = await registerUser(form);
    setUser(result.data.data.user);
    return result.data.data.user;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isAuthLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
