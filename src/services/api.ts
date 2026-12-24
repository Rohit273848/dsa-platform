import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // Send HttpOnly authentication cookie automatically
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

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
