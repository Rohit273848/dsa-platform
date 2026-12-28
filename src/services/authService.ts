import { api, clearStoredAuthToken, setStoredAuthToken } from "./api";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
  updatedAt?: string;
};

type AuthResponse = {
  success: boolean;
  message?: string;
  token?: string;
  user: AuthUser;
};

export async function registerStudent(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  const { data } = await api.post<AuthResponse>("/auth/register", payload);
  if (data.token) {
    setStoredAuthToken(data.token);
  }
  return data.user;
}

export async function loginStudent(payload: {
  email: string;
  password: string;
}): Promise<AuthUser> {
  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  if (data.token) {
    setStoredAuthToken(data.token);
  }
  return data.user;
}

export async function logoutStudent(): Promise<void> {
  try {
    await api.post("/auth/logout");
  } finally {
    clearStoredAuthToken();
  }
}

export async function getCurrentUser(): Promise<AuthUser> {
  const { data } = await api.get<AuthResponse>("/auth/me");
  return data.user;
}
