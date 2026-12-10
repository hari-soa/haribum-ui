import { Bell, ImagePlus, Images, LogOut, Plus, X } from "lucide-react";
import { albumInitials } from "../../utils/album_helpers";
import {
  ADD_ALBUM_BUTTON,
  ALBUM_HEADING,
  ALBUM_ITEM_ACTIVE,
  ALBUM_ITEM_BASE,
  ALBUM_ITEM_IDLE,
  ALBUM_LIST,
  ALBUM_NAME,
  ALBUM_THUMB,
  ALBUM_THUMB_COLORS,
  ALBUM_THUMB_IMAGE,
  MOBILE_CLOSE,
  MOBILE_SCRIM,
  NAV_BADGE,
  NAV_COUNT,
  NAV_ITEM_ACTIVE,
  NAV_ITEM_BASE,
  NAV_ITEM_IDLE,
  NAV_LIST,
  NEW_ALBUM_BUTTON,
  PROFILE_AVATAR,
  PROFILE_CARD,
  PROFILE_DETAILS,
  PROFILE_HANDLE,
  PROFILE_INITIAL,
  PROFILE_NAME,
  SECTION_HEADING,
  SIDEBAR_BASE,
  SIDEBAR_BOTTOM,
  SIDEBAR_BRAND,
  SIDEBAR_BRAND_MARK,
  SIDEBAR_CLOSED,
  SIDEBAR_EMPTY,
  SIDEBAR_OPEN,
  SIGN_OUT_BUTTON,
} from "../../styles/sidebar_styles";

export const Sidebar = ({
  user,
  albums,
  invitations,
  view,
  selectedId,
  open,
  onClose,
  onShowAlbums,
  onShowInvitations,
  onSelectAlbum,
  onCreateAlbum,
  onSignOut,
}) => {
  const allAlbumsActive = view === "albums" && !selectedId;
  return (
    <>
      <aside
        className={`${SIDEBAR_BASE} ${open ? SIDEBAR_OPEN : SIDEBAR_CLOSED}`}
      >
        <div className={SIDEBAR_BRAND}>
          <span className={SIDEBAR_BRAND_MARK}>
            <ImagePlus size={18} />
          </span>
          <span>haribum</span>
          <button
            className={MOBILE_CLOSE}
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <button className={NEW_ALBUM_BUTTON} onClick={onCreateAlbum}>
          <Plus size={17} strokeWidth={2.5} /> New album
        </button>
        <div className={SECTION_HEADING}>
          <span>YOUR SPACE</span>
        </div>
        <nav className={NAV_LIST}>
          <button
            className={`${NAV_ITEM_BASE} ${allAlbumsActive ? NAV_ITEM_ACTIVE : NAV_ITEM_IDLE}`}
            onClick={onShowAlbums}
          >
            <Images size={17} />
            <span>All albums</span>
            <span className={NAV_COUNT}>{albums.length}</span>
          </button>
          <button
            className={`${NAV_ITEM_BASE} ${view === "invitations" ? NAV_ITEM_ACTIVE : NAV_ITEM_IDLE}`}
            onClick={onShowInvitations}
          >
            <Bell size={17} />
            <span>Invitations</span>
            {invitations.length > 0 && (
              <span className={NAV_BADGE}>{invitations.length}</span>
            )}
          </button>
        </nav>
        <div className={ALBUM_HEADING}>
          <span>ALBUMS</span>
          <button
            className={ADD_ALBUM_BUTTON}
            aria-label="Create album"
            onClick={onCreateAlbum}
          >
            <Plus size={15} />
          </button>
        </div>
        <nav className={ALBUM_LIST}>
          {albums.map((album, index) => (
            <button
              key={album.id}
              className={`${ALBUM_ITEM_BASE} ${selectedId === album.id && view === "albums" ? ALBUM_ITEM_ACTIVE : ALBUM_ITEM_IDLE}`}
              onClick={() => onSelectAlbum(album.id)}
            >
              <span
                className={`${ALBUM_THUMB} ${ALBUM_THUMB_COLORS[index % ALBUM_THUMB_COLORS.length]}`}
              >
                {album.cover_url ? (
                  <img
                    className={ALBUM_THUMB_IMAGE}
                    src={album.cover_url}
                    alt=""
                  />
                ) : (
                  <span>{albumInitials(album.name)}</span>
                )}
              </span>
              <span className={ALBUM_NAME}>{album.name}</span>
            </button>
          ))}
          {albums.length === 0 && (
            <p className={SIDEBAR_EMPTY}>Your albums will show up here.</p>
          )}
        </nav>
        <div className={SIDEBAR_BOTTOM}>
          <div className={PROFILE_CARD}>
            {user.avatar_url ? (
              <img className={PROFILE_AVATAR} src={user.avatar_url} alt="" />
            ) : (
              <span className={`${PROFILE_AVATAR} ${PROFILE_INITIAL}`}>
                {(user.display_name || user.username || "Y")
                  .slice(0, 1)
                  .toUpperCase()}
              </span>
            )}
            <span className={PROFILE_DETAILS}>
              <b className={PROFILE_NAME}>
                {user.display_name || user.username}
              </b>
              <small className={PROFILE_HANDLE}>@{user.username}</small>
            </span>
            <button
              className={SIGN_OUT_BUTTON}
              aria-label="Sign out"
              title="Sign out"
              onClick={onSignOut}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
      {open && (
        <button
          className={MOBILE_SCRIM}
          aria-label="Close menu"
          onClick={onClose}
        />
      )}
    </>
  );
};
