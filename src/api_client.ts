export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000").replace(/\/$/, "");
const TOKEN_STORAGE_KEY = "haribum_access_token";

export const getStoredToken = () => window.localStorage.getItem(TOKEN_STORAGE_KEY);

export const saveToken = (token: string | null) => {
  if (token) {
    window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
};

export const request = async <T>(path: string, options: RequestInit = {}, token = getStoredToken()): Promise<T> => {
  const headers = new Headers(options.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error(`Can't connect to Haribum at ${API_BASE_URL}. Check the API server and VITE_API_BASE_URL.`);
  }
  if (!response.ok) {
    const body = await response.text();
    let message = body;
    try {
      const parsed = JSON.parse(body) as { detail?: string; message?: string; error?: string };
      message = parsed.detail || parsed.message || parsed.error || body;
    } catch {
      message = body;
    }
    throw new Error(message || `Request failed (${response.status})`);
  }
  if (response.status === 204) return undefined as T;
  const body = await response.text();
  return body ? JSON.parse(body) as T : undefined as T;
};

export const asList = <T>(payload: unknown, key: string): T[] => {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === "object") {
    const data = payload as Record<string, unknown>;
    if (Array.isArray(data[key])) return data[key] as T[];
    if (Array.isArray(data.items)) return data.items as T[];
  }
  throw new Error(`The API returned an unexpected ${key} response.`);
};
