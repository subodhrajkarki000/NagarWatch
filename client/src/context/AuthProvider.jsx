
import { useState, useEffect } from "react";

import { AuthContext } from "./AuthContext.js";

import {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../services/authService";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState(null);

  // Restore authentication when the application loads
  useEffect(() => {
    let active = true;

    const checkAuth = async () => {
      try {
        const data = await getCurrentUser();

        if (active) {
          setUser(data.user);
          setSessionError(null);
        }
      } catch (error) {
        if (active) {
          setUser(null);

          if (error.response?.status !== 401) {
            setSessionError(
              "Unable to verify your session."
            );
          }
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    checkAuth();

    return () => {
      active = false;
    };
  }, []);

  // Register a new citizen
  const register = async (userData) => {
    return await registerUser(userData);
  };

  // Login
  const login = async (credentials) => {
    const data = await loginUser(credentials);

    setUser(data.user);
    setSessionError(null);

    return data;
  };

  // Logout
  const logout = async () => {
    const data = await logoutUser();

    setUser(null);
    setSessionError(null);

    return data;
  };

  const value = {
    user,
    loading,
    sessionError,
    isAuthenticated: Boolean(user),
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
