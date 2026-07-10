// The backend base URL comes from the .env file — never hardcode it.
// See .env.example for setup instructions.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

// --- Placeholder ---
// These auth paths are not implemented on the backend that was supplied
// (server.js / app.js only expose POST /posts and GET /posts). They are
// wired here so the frontend is ready the moment the backend adds them.
export const AUTH_LOGIN_PATH = import.meta.env.VITE_AUTH_LOGIN_PATH || "/auth/login";
export const AUTH_REGISTER_PATH = import.meta.env.VITE_AUTH_REGISTER_PATH || "/auth/register";
export const AUTH_ME_PATH = import.meta.env.VITE_AUTH_ME_PATH || "/auth/me";

// Real, confirmed backend endpoints (from app.js)
export const POSTS_PATH = "/posts";

export const MAX_IMAGE_SIZE_MB = 8;
export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
