import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const AUTH_TOKEN_STORAGE_KEY = "dsa-auth-token";

export function getStoredAuthToken(): string | null {
  try {
    return localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredAuthToken(token: string): void {
  try {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
  } catch {
    // Ignore storage errors (e.g., private browsing quota)
  }
}

export function clearStoredAuthToken(): void {
  try {
    localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Send HttpOnly authentication cookie automatically
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 30000,
});

// Fallback Authorization header for cross-site deployments where browsers block
// third-party HttpOnly cookies (e.g., Vercel frontend <-> Render backend).
api.interceptors.request.use((config) => {
  const token = getStoredAuthToken();
  if (token) {
    config.headers = config.headers ?? {};
    if (!config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      const url = error.config?.url || "";
      if (!url.includes("/auth/login") && !url.includes("/auth/register")) {
        clearStoredAuthToken();
      }
    }
    return Promise.reject(error);
  }
);

export type ApiErrorInfo = {
  message: string;
  field?: "name" | "email" | "password";
  status?: number;
  isOffline: boolean;
};

export function parseApiError(
  error: unknown,
  fallback = "Something didn't work. Please try again."
): ApiErrorInfo {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const data = error.response?.data as
      | { message?: string; field?: "name" | "email" | "password" }
      | undefined;

    if (error.code === "ECONNABORTED") {
      return {
        message: "This is taking longer than expected. Please try again.",
        isOffline: true,
      };
    }

    if (!error.response) {
      return {
        message: fallback,
        isOffline: true,
      };
    }

    if (status === 401) {
      return {
        message:
          data?.message ||
          "Incorrect email or password. Please double-check and try again.",
        field: data?.field,
        status,
        isOffline: false,
      };
    }

    if (status === 409) {
      return {
        message:
          data?.message ||
          "An account with this email already exists. Try signing in instead.",
        field: data?.field || "email",
        status,
        isOffline: false,
      };
    }

    if (status && status >= 500) {
      return {
        message: "We're having trouble completing that right now. Please try again shortly.",
        status,
        isOffline: false,
      };
    }

    if (data?.message) {
      return {
        message: data.message,
        field: data.field,
        status,
        isOffline: false,
      };
    }
  }

  return {
    message: fallback,
    isOffline: false,
  };
}

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something didn't work. Please try again."
): string {
  return parseApiError(error, fallback).message;
}
