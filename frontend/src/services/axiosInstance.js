import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE_URL } from "../utils/constants";
import { getToken, clearToken } from "../utils/tokenStorage";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    Accept: "application/json",
  },
});

// --- Request interceptor ---
// Automatically attaches the JWT (when present) to every outgoing request.
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- Response interceptor ---
// Centralizes error handling so individual components don't need to.
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      // Network error, timeout, backend unreachable, CORS, etc.
      toast.error("Can't reach the server. Check your connection and try again.");
      return Promise.reject(error);
    }

    const { status, data } = error.response;
    const message = data?.message || data?.error;

    switch (status) {
      case 400:
        toast.error(message || "That request wasn't valid. Check the form and try again.");
        break;
      case 401:
        toast.error(message || "Your session has expired. Please sign in again.");
        clearToken();
        // Redirect to login without a hard reload where possible.
        if (typeof window !== "undefined" && window.location.pathname !== "/login") {
          window.location.href = "/login";
        }
        break;
      case 403:
        toast.error(message || "You don't have permission to do that.");
        break;
      case 404:
        toast.error(message || "We couldn't find what you were looking for.");
        break;
      case 413:
        toast.error("That file is too large to upload.");
        break;
      case 422:
        toast.error(message || "Some fields need a second look.");
        break;
      case 500:
      default:
        toast.error(message || "Something went wrong on our end. Please try again.");
        break;
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
