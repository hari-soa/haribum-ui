import { request } from "./api_client";
import type { AuthResult, ProviderName, User } from "./types";

export const signInWithProvider = (provider: ProviderName, idToken: string) =>
  request<AuthResult>(`/auth/${provider}`, {
    method: "POST",
    body: JSON.stringify({ id_token: idToken }),
  }, null);

export const getCurrentUser = async () => {
  const payload = await request<User | { user: User }>("/auth/me");
  return "user" in payload ? payload.user : payload;
};

export const updateUsername = (username: string) =>
  request<void>("/auth/username", { method: "PUT", body: JSON.stringify({ username }) });
