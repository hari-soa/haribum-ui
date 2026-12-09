import { useCallback, useEffect, useRef, useState } from "react";
import { ImagePlus, Plus, Trash2, Upload, Video, X } from "lucide-react";
import { API_BASE_URL } from "../services/api_client";
import {
  deleteAlbumMedia,
  getAlbumMedia,
  streamAlbumEvents,
  uploadAlbumMedia,
} from "../services/media_api";
import { AuthenticatedMedia } from "./authenticated_media";
import { EmptyState } from "./empty_state";
import "../styles/media_gallery.css";
const resolveMediaUrl = (source) => {
  if (!source) return "";
  try {
    return new URL(source, `${API_BASE_URL}/`).toString();
  } catch {
    return source;
  }
};
const mediaUrl = (item) =>
  resolveMediaUrl(item.thumbnail_url || item.url || item.media_url || "");
const originalMediaUrl = (item) =>
  resolveMediaUrl(item.url || item.media_url || item.thumbnail_url || "");
const isVideo = (item) =>
  (item.mime_type || item.content_type || item.type || "")
    .toLowerCase()
    .includes("video");
export const MediaGallery = ({
  album,
  token,
  userId,
  onError,
  onToast,
  onAlbumUpdated,
  onSyncState,
}) => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [saving, setSaving] = useState(false);
  const [liveError, setLiveError] = useState("");
  const [activeMedia, setActiveMedia] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const uploadRef = useRef(null);
  const refreshMedia = useCallback(async () => {
    const items = await getAlbumMedia(album.id);
    setMedia(items);
    setLoadError(false);
  }, [album.id]);
  useEffect(() => {
    let active = true;
    setLoading(true);
    getAlbumMedia(album.id)
      .then((items) => {
        if (!active) return;
        setMedia(items);
        setLoadError(false);
        onError("");
      })
      .catch((mediaError) => {
        if (active) {
          setLoadError(true);
          onError(
            mediaError instanceof Error
              ? mediaError.message
              : "Album media could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [album.id, onError, reloadKey]);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLiveError("");
    onSyncState("connecting");
    const handleStreamStatus = (message) => {
      if (!active) return;
      setLiveError(message);
      onSyncState(message ? "reconnecting" : "connected");
    };
    void streamAlbumEvents(
      album.id,
      token,
      controller.signal,
      () => {
        void refreshMedia().catch((mediaError) => {
          if (active)
            onError(
              mediaError instanceof Error
                ? mediaError.message
                : "Album media could not be refreshed.",
            );
        });
        void onAlbumUpdated().catch((refreshError) => {
          if (active)
            onError(
              refreshError instanceof Error
                ? refreshError.message
                : "Album updates could not be refreshed.",
            );
        });
      },
      handleStreamStatus,
    );
    return () => {
      active = false;
      controller.abort();
    };
  }, [album.id, onAlbumUpdated, onError, onSyncState, refreshMedia, token]);
  useEffect(() => {
    if (!activeMedia) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveMedia(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeMedia]);
  const uploadFiles = async (files) => {
    if (!files?.length) return;
    const selectedFiles = Array.from(files);
    setSaving(true);
    onError("");
    try {
      for (const file of selectedFiles) await uploadAlbumMedia(album.id, file);
      await refreshMedia();
      await onAlbumUpdated();
      onToast(
        `${selectedFiles.length === 1 ? "Moment" : `${selectedFiles.length} moments`} added to ${album.name}.`,
      );
    } catch (uploadError) {
      onError(
        uploadError instanceof Error
          ? uploadError.message
          : "Your media could not be uploaded.",
      );
    } finally {
      setSaving(false);
      if (uploadRef.current) uploadRef.current.value = "";
    }
  };
  const removeActiveMedia = async () => {
    if (!activeMedia) return;
    setDeleting(true);
    onError("");
    try {
      await deleteAlbumMedia(album.id, activeMedia.id);
      setActiveMedia(null);
      await refreshMedia();
      await onAlbumUpdated();
      onToast("Moment deleted.");
    } catch (deleteError) {
      onError(
        deleteError instanceof Error
          ? deleteError.message
          : "The moment could not be deleted.",
      );
    } finally {
      setDeleting(false);
    }
  };
  return (
    <section className="media_gallery">
      <div className="album_toolbar">
        <div>
          <h2>
            All moments <span>{media.length}</span>
          </h2>
          <p>Every memory, together in one place.</p>
        </div>
        <label className={`upload_button ${saving ? "button_busy" : ""}`}>
          <Upload size={16} /> {saving ? "Adding…" : "Add moments"}
          <input
            ref={uploadRef}
            type="file"
            accept="image/*,video/*"
            multiple
            disabled={saving}
            onChange={(event) => void uploadFiles(event.target.files)}
          />
        </label>
      </div>
      {liveError && (
        <p className="live_notice" role="status">
          <span /> {liveError}
        </p>
      )}
      {loading ? (
        <div className="media_loading">
          <span className="loading_orb" />
          <p>Finding shared moments…</p>
        </div>
      ) : loadError ? (
        <div className="media_load_error" role="status">
          <p>Shared moments couldn’t load just now.</p>
          <button
            className="secondary_button"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Try again
          </button>
        </div>
      ) : media.length ? (
        <div className="media_grid">
          {media.map((item, index) => (
            <button
              className={`media_tile media_tile_${index % 6}`}
              key={item.id}
              onClick={() => setActiveMedia(item)}
              aria-label={`Open ${item.filename || (isVideo(item) ? "video" : "photo")}`}
            >
              <AuthenticatedMedia
                source={mediaUrl(item)}
                kind="image"
                alt={item.filename || "A shared moment"}
                fallback={
                  <span className="media_placeholder">
                    <ImagePlus size={25} />
                  </span>
                }
              />
              {isVideo(item) && (
                <span className="video_marker">
                  <Video size={14} fill="currentColor" />
                </span>
              )}
              {item.uploaded_by?.username && (
                <span className="media_credit">
                  @{item.uploaded_by.username}
                </span>
              )}
            </button>
          ))}
          <button
            className="add_media_tile"
            onClick={() => uploadRef.current?.click()}
          >
            <span>
              <Plus size={20} />
            </span>
            <b>Add a moment</b>
          </button>
        </div>
      ) : (
        <EmptyState
          icon={<ImagePlus size={24} />}
          title="A good place for a first memory"
          body="Add the first photo or video and let everyone in the album enjoy it."
          action={
            <button
              className="primary_button"
              onClick={() => uploadRef.current?.click()}
            >
              <Upload size={16} /> Add the first moment
            </button>
          }
        />
      )}
      {activeMedia && (
        <div
          className="lightbox_scrim"
          role="dialog"
          aria-modal="true"
          aria-label="Shared album media"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveMedia(null);
          }}
        >
          <button
            className="lightbox_close"
            aria-label="Close media"
            onClick={() => setActiveMedia(null)}
          >
            <X size={21} />
          </button>
          <AuthenticatedMedia
            source={originalMediaUrl(activeMedia)}
            kind={isVideo(activeMedia) ? "video" : "image"}
            alt={activeMedia.filename || "A shared moment"}
          />
          {activeMedia.uploader_id === userId && (
            <button
              className="lightbox_delete"
              disabled={deleting}
              onClick={() => void removeActiveMedia()}
            >
              <Trash2 size={16} /> {deleting ? "Deleting…" : "Delete"}
            </button>
          )}
          {activeMedia.filename && (
            <span className="lightbox_caption">{activeMedia.filename}</span>
          )}
        </div>
      )}
    </section>
  );
};
