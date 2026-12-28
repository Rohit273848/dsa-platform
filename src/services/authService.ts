import { api } from "./api";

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
  user: AuthUser;
};

export async function registerStudent(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  const { data } = await api.post<AuthResponse>("/auth/register", payload);
  return data.user;
}

export async function loginStudent(payload: {
  email: string;
  password: string;
}): Promise<AuthUser> {
  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  return data.user;
}

export async function logoutStudent(): Promise<void> {
  await api.post("/auth/logout");
}

export async function getCurrentUser(): Promise<AuthUser> {
  const { data } = await api.get<AuthResponse>("/auth/me");
  return data.user;
}
