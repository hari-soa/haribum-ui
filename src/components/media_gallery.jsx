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
import { LOADING_ORB } from "../styles/app_styles";
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from "../styles/button_styles";
import * as STYLES from "../styles/media_gallery_styles";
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
    <section>
      <div className={STYLES.GALLERY_TOOLBAR}>
        <div>
          <h2 className={STYLES.GALLERY_TITLE}>
            All moments{" "}
            <span className={STYLES.GALLERY_COUNT}>{media.length}</span>
          </h2>
          <p className={STYLES.GALLERY_SUBTITLE}>
            Every memory, together in one place.
          </p>
        </div>
        <label
          className={`${STYLES.UPLOAD_BUTTON} ${saving ? STYLES.UPLOAD_BUSY : ""}`}
        >
          <Upload size={16} /> {saving ? "Adding…" : "Add moments"}
          <input
            className={STYLES.UPLOAD_INPUT}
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
        <p className={STYLES.LIVE_NOTICE} role="status">
          <span className={STYLES.LIVE_NOTICE_DOT} /> {liveError}
        </p>
      )}
      {loading ? (
        <div className={STYLES.GALLERY_LOADING}>
          <span className={LOADING_ORB} />
          <p>Finding shared moments…</p>
        </div>
      ) : loadError ? (
        <div className={STYLES.GALLERY_LOAD_ERROR} role="status">
          <p>Shared moments couldn’t load just now.</p>
          <button
            className={SECONDARY_BUTTON}
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Try again
          </button>
        </div>
      ) : media.length ? (
        <div className={STYLES.MEDIA_GRID}>
          {media.map((item, index) => (
            <button
              className={`${STYLES.MEDIA_TILE} ${index % 6 === 0 ? STYLES.MEDIA_TILE_TALL : ""} ${index % 6 === 3 ? STYLES.MEDIA_TILE_WIDE : ""}`}
              key={item.id}
              onClick={() => setActiveMedia(item)}
              aria-label={`Open ${item.filename || (isVideo(item) ? "video" : "photo")}`}
            >
              <AuthenticatedMedia
                source={mediaUrl(item)}
                kind="image"
                className={STYLES.MEDIA_TILE_IMAGE}
                alt={item.filename || "A shared moment"}
                fallback={
                  <span className={STYLES.MEDIA_PLACEHOLDER}>
                    <ImagePlus size={25} />
                  </span>
                }
              />
              {isVideo(item) && (
                <span className={STYLES.VIDEO_MARKER}>
                  <Video size={14} fill="currentColor" />
                </span>
              )}
              {item.uploaded_by?.username && (
                <span className={STYLES.MEDIA_CREDIT}>
                  @{item.uploaded_by.username}
                </span>
              )}
            </button>
          ))}
          <button
            className={STYLES.ADD_MEDIA_TILE}
            onClick={() => uploadRef.current?.click()}
          >
            <span className={STYLES.ADD_MEDIA_ICON}>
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
              className={PRIMARY_BUTTON}
              onClick={() => uploadRef.current?.click()}
            >
              <Upload size={16} /> Add the first moment
            </button>
          }
        />
      )}
      {activeMedia && (
        <div
          className={STYLES.LIGHTBOX_SCRIM}
          role="dialog"
          aria-modal="true"
          aria-label="Shared album media"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveMedia(null);
          }}
        >
          <button
            className={STYLES.LIGHTBOX_CLOSE}
            aria-label="Close media"
            onClick={() => setActiveMedia(null)}
          >
            <X size={21} />
          </button>
          <AuthenticatedMedia
            source={originalMediaUrl(activeMedia)}
            kind={isVideo(activeMedia) ? "video" : "image"}
            className={STYLES.LIGHTBOX_MEDIA}
            alt={activeMedia.filename || "A shared moment"}
          />
          {activeMedia.uploader_id === userId && (
            <button
              className={STYLES.LIGHTBOX_DELETE}
              disabled={deleting}
              onClick={() => void removeActiveMedia()}
            >
              <Trash2 size={16} /> {deleting ? "Deleting…" : "Delete"}
            </button>
          )}
          {activeMedia.filename && (
            <span className={STYLES.LIGHTBOX_CAPTION}>
              {activeMedia.filename}
            </span>
          )}
        </div>
      )}
    </section>
  );
};
