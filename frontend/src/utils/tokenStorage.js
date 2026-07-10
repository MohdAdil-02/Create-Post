// Centralized token storage so the rest of the app never touches
// localStorage directly. Swapping storage strategy (e.g. to an
// httpOnly cookie set by the backend) only requires editing this file.

const TOKEN_KEY = "cp_auth_token";

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    // localStorage can throw in private-browsing/blocked-storage contexts
    return null;
  }
}

export function setToken(token) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // fail silently — user simply won't stay logged in across reloads
  }
}

export function clearToken() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* no-op */
  }
}
