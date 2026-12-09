import { API_BASE_URL, asList, getStoredToken, request } from "./api_client";
export const getAlbumMedia = async (albumId) =>
  asList(
    await request(`/albums/${encodeURIComponent(albumId)}/media`),
    "media",
  );
export const uploadAlbumMedia = (albumId, file) => {
  const body = new FormData();
  body.append("file", file);
  return request(`/albums/${encodeURIComponent(albumId)}/media`, {
    method: "POST",
    body,
  });
};
export const deleteAlbumMedia = (albumId, mediaId) =>
  request(
    `/albums/${encodeURIComponent(albumId)}/media/${encodeURIComponent(mediaId)}`,
    { method: "DELETE" },
  );
export const fetchMediaBlob = async (url, signal) => {
  const token = getStoredToken();
  const response = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    signal,
  });
  if (!response.ok) throw new Error(`Media unavailable (${response.status})`);
  return response.blob();
};
export const streamAlbumEvents = async (
  albumId,
  token,
  signal,
  onEvent,
  onError,
) => {
  while (!signal.aborted) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/albums/${encodeURIComponent(albumId)}/events`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "text/event-stream",
          },
          signal,
        },
      );
      if (!response.ok)
        throw new Error(`Live updates unavailable (${response.status})`);
      if (!response.body)
        throw new Error("The API did not provide a live event stream.");
      onError("");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (!signal.aborted) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const messages = buffer.split(/\r?\n\r?\n/);
        buffer = messages.pop() || "";
        if (
          messages.some((message) =>
            message.split(/\r?\n/).some((line) => line.startsWith("data:")),
          )
        )
          onEvent();
      }
      if (!signal.aborted) onError("Live event stream closed. Reconnecting…");
    } catch (error) {
      if (signal.aborted) return;
      onError(
        error instanceof Error
          ? error.message
          : "Live updates stopped. Reconnecting…",
      );
    }
    await new Promise((resolve) => window.setTimeout(resolve, 2000));
  }
};
