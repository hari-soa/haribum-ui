import { request } from "./api_client";
export const signInWithProvider = (provider, idToken) =>
  request(
    `/auth/${provider}`,
    {
      method: "POST",
      body: JSON.stringify({ id_token: idToken }),
    },
    null,
  );
export const getCurrentUser = async () => {
  const payload = await request("/auth/me");
  return "user" in payload ? payload.user : payload;
};
export const updateUsername = (username) =>
  request("/auth/username", {
    method: "PUT",
    body: JSON.stringify({ username }),
  });
