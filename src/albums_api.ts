import { asList, request } from "./api_client";
import type { Album, Invitation } from "./types";

export const getAlbums = async () => asList<Album>(await request<unknown>("/albums"), "albums");

export const createAlbum = async (name: string, memberUsernames: string[]) => {
  const result = await request<{ album: Album }>("/albums", {
    method: "POST",
    body: JSON.stringify({ name, member_usernames: memberUsernames }),
  });
  return result.album;
};

export const renameAlbum = (albumId: string, name: string) =>
  request<void>(`/albums/${encodeURIComponent(albumId)}`, {
    method: "PATCH",
    body: JSON.stringify({ name }),
  });

export const inviteToAlbum = (albumId: string, username: string) =>
  request<void>(`/albums/${encodeURIComponent(albumId)}/invitations`, {
    method: "POST",
    body: JSON.stringify({ username }),
  });

export const getInvitations = async () =>
  asList<Invitation>(await request<unknown>("/invitations"), "invitations");

export const respondToInvitation = (invitationId: string, accept: boolean) =>
  request<void>(`/invitations/${encodeURIComponent(invitationId)}/${accept ? "accept" : "decline"}`, {
    method: "POST",
  });
