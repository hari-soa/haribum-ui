export type User = {
  id: string;
  username?: string | null;
  display_name?: string | null;
  email?: string | null;
  avatar_url?: string | null;
};

export type Album = {
  id: string;
  name: string;
  owner_id?: string;
  member_count?: number;
  members?: User[];
  cover_url?: string | null;
  media_count?: number;
  updated_at?: string;
};

export type Invitation = {
  id: string;
  album_id: string;
  album_name?: string;
  inviter?: User;
  inviter_username?: string;
  created_at?: string;
};

export type MediaItem = {
  id: string;
  url?: string;
  media_url?: string;
  thumbnail_url?: string;
  filename?: string;
  mime_type?: string;
  content_type?: string;
  uploader_id?: string;
  type?: string;
  uploaded_by?: User;
  created_at?: string;
};

export type AuthResult = {
  access_token?: string;
  token?: string;
  user?: User;
};

export type ProviderName = "google" | "apple";
