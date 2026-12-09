import { asList, request } from "./api_client";
export const getAlbums = async () => asList(await request("/albums"), "albums");
export const createAlbum = async (name, memberUsernames) => {
  const result = await request("/albums", {
    method: "POST",
    body: JSON.stringify({ name, member_usernames: memberUsernames }),
  });
  return result.album;
};
export const renameAlbum = (albumId, name) =>
  request(`/albums/${encodeURIComponent(albumId)}`, {
    method: "PATCH",
    body: JSON.stringify({ name }),
  });
export const inviteToAlbum = (albumId, username) =>
  request(`/albums/${encodeURIComponent(albumId)}/invitations`, {
    method: "POST",
    body: JSON.stringify({ username }),
  });
export const getInvitations = async () =>
  asList(await request("/invitations"), "invitations");
export const respondToInvitation = (invitationId, accept) =>
  request(
    `/invitations/${encodeURIComponent(invitationId)}/${accept ? "accept" : "decline"}`,
    {
      method: "POST",
    },
  );
