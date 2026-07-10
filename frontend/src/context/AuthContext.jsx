import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import * as authService from "../services/authService";
import { getToken, setToken, clearToken } from "../utils/tokenStorage";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(getToken()));
  const [isLoading, setIsLoading] = useState(Boolean(getToken()));

  // On first load, if a token exists, try to resolve the current user.
  // NOTE: this calls the placeholder /auth/me route — see authService.js.
  useEffect(() => {
    async function hydrateUser() {
      if (!getToken()) {
        setIsLoading(false);
        return;
      }
      try {
        const currentUser = await authService.fetchCurrentUser();
        setUser(currentUser);
        setIsAuthenticated(true);
      } catch {
        // Token invalid/expired, or /auth/me not implemented yet on backend
        clearToken();
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    }
    hydrateUser();
  }, []);

  async function login(credentials) {
    const { token, user: loggedInUser } = await authService.login(credentials);
    setToken(token);
    setUser(loggedInUser);
    setIsAuthenticated(true);
    toast.success(`Welcome back${loggedInUser?.name ? `, ${loggedInUser.name}` : ""}.`);
  }

  async function register(details) {
    const { token, user: newUser } = await authService.register(details);
    setToken(token);
    setUser(newUser);
    setIsAuthenticated(true);
    toast.success("Account created.");
  }

  function logout() {
    clearToken();
    setUser(null);
    setIsAuthenticated(false);
    toast.success("Signed out.");
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, isLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
