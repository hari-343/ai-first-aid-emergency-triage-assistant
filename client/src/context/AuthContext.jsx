// context/AuthContext.jsx
// Provides global authentication state (user, login, signup, logout)
// to the entire application using React Context API

import React, { createContext, useState, useEffect, useContext } from "react";
import { loginApi, signupApi, getMeApi } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while checking existing session
  const [authError, setAuthError] = useState(null);

  // On first load, check if a token exists and try to fetch the user's profile
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      if (token && savedUser) {
        try {
          // Verify token is still valid by fetching current user
          const { data } = await getMeApi();
          setUser(data);
        } catch (error) {
          // Token invalid/expired - clear storage
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  /**
   * Logs in a user with email/password
   */
  const login = async (email, password) => {
    setAuthError(null);
    try {
      const { data } = await loginApi({ email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.message || "Login failed. Please try again.";
      setAuthError(message);
      return { success: false, message };
    }
  };

  /**
   * Registers a new user
   */
  const signup = async (formData) => {
    setAuthError(null);
    try {
      const { data } = await signupApi(formData);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.message || "Signup failed. Please try again.";
      setAuthError(message);
      return { success: false, message };
    }
  };

  /**
   * Logs the user out and clears all stored session data
   */
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        authError,
        setAuthError,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access to the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
