import { api } from "./api";

export type AuthProvider = "local" | "google" | "both";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  profilePicture?: string;
  authProvider?: AuthProvider;
  createdAt?: string;
  updatedAt?: string;
};

type AuthResponse = {
  success: boolean;
  message?: string;
  isNewUser?: boolean;
  linked?: boolean;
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

export async function loginWithGoogle(payload: {
  code?: string;
  credential?: string;
}): Promise<{ user: AuthUser; isNewUser?: boolean; linked?: boolean }> {
  const { data } = await api.post<AuthResponse>("/auth/google", payload);
  return {
    user: data.user,
    isNewUser: data.isNewUser,
    linked: data.linked,
  };
}

export async function logoutStudent(): Promise<void> {
  await api.post("/auth/logout");
}

export async function getCurrentUser(): Promise<AuthUser> {
  const { data } = await api.get<AuthResponse>("/auth/me");
  return data.user;
}
