import axiosInstance from "./axiosInstance";
import { AUTH_LOGIN_PATH, AUTH_REGISTER_PATH, AUTH_ME_PATH } from "../utils/constants";

// ============================================================================
// PLACEHOLDER SERVICE
// ----------------------------------------------------------------------------
// The backend provided (server.js, app.js, db.js, post.model.js) exposes
// only two routes: POST /posts and GET /posts. There is no user model, no
// auth middleware, and no login/register/me route.
//
// The functions below are wired to call the paths defined in
// src/utils/constants.js (AUTH_LOGIN_PATH / AUTH_REGISTER_PATH / AUTH_ME_PATH)
// so that AuthContext, ProtectedRoute, and the Login/Register pages all work
// end-to-end the moment those routes exist on the backend. Until then, these
// calls will 404 — that's expected, not a bug in this frontend.
//
// Expected contract (adjust to match whatever the backend team builds):
//   POST /auth/register  { name, email, password } -> { token, user }
//   POST /auth/login      { email, password }        -> { token, user }
//   GET  /auth/me         (Bearer token)              -> { user }
// ============================================================================

export async function login({ email, password }) {
  const { data } = await axiosInstance.post(AUTH_LOGIN_PATH, { email, password });
  return data; // expected shape: { token, user }
}

export async function register({ name, email, password }) {
  const { data } = await axiosInstance.post(AUTH_REGISTER_PATH, { name, email, password });
  return data; // expected shape: { token, user }
}

export async function fetchCurrentUser() {
  const { data } = await axiosInstance.get(AUTH_ME_PATH);
  return data.user;
}
