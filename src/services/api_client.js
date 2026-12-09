export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"
).replace(/\/$/, "");
const TOKEN_STORAGE_KEY = "haribum_access_token";
export const getStoredToken = () =>
  window.localStorage.getItem(TOKEN_STORAGE_KEY);
export const saveToken = (token) => {
  if (token) {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
};
export const request = async (path, options = {}, token = getStoredToken()) => {
  const headers = new Headers(options.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData))
    headers.set("Content-Type", "application/json");
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error(
      `Can't connect to Haribum at ${API_BASE_URL}. Check the API server and VITE_API_BASE_URL.`,
    );
  }
  if (!response.ok) {
    const body = await response.text();
    let message = body;
    try {
      const parsed = JSON.parse(body);
      message = parsed.detail || parsed.message || parsed.error || body;
    } catch {
      message = body;
    }
    throw new Error(message || `Request failed (${response.status})`);
  }
  if (response.status === 204) return undefined;
  const body = await response.text();
  return body ? JSON.parse(body) : undefined;
};
export const asList = (payload, key) => {
  if (Array.isArray(payload)) return payload;
  if (payload && typeof payload === "object") {
    const data = payload;
    if (Array.isArray(data[key])) return data[key];
    if (Array.isArray(data.items)) return data.items;
  }
  throw new Error(`The API returned an unexpected ${key} response.`);
};
