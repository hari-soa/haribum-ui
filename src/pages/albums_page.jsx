import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  CircleHelp,
  Clock3,
  ImagePlus,
  Images,
  Pencil,
  Plus,
  Search,
  Send,
  UserRoundPlus,
  Users,
  X,
} from "lucide-react";
import {
  createAlbum,
  getAlbums,
  getInvitations,
  inviteToAlbum,
  renameAlbum,
  respondToInvitation,
} from "../services/albums_api";
import { EmptyState } from "../components/empty_state";
import { MediaGallery } from "../components/media_gallery";
import { Sidebar } from "../components/layout/sidebar";
import { Topbar } from "../components/layout/topbar";
import { AlbumDialog } from "../components/modals/album_dialog";
import { Toast } from "../components/common/toast";
import { LOADING_ORB } from "../styles/app_styles";
import {
  COMPACT_BUTTON_SIZE,
  PRIMARY_BUTTON,
  SECONDARY_BUTTON,
} from "../styles/button_styles";
import {
  albumInitials,
  albumMemberCount,
  formatDate,
  isFriendsAlbum,
} from "../utils/album_helpers";
import * as STYLES from "../styles/albums_page_styles";

export const AlbumDashboard = ({ user, token, onSignOut }) => {
  const [albums, setAlbums] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [view, setView] = useState("albums");
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");
  const [dialog, setDialog] = useState(null);
  const [albumName, setAlbumName] = useState("");
  const [usernameInput, setUsernameInput] = useState("");
  const [albumKind, setAlbumKind] = useState("friends");
  const [saving, setSaving] = useState(false);
  const [busyInvitation, setBusyInvitation] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [syncState, setSyncState] = useState("connected");
  const selectedAlbum = albums.find((album) => album.id === selectedId) || null;
  const refreshDashboard = useCallback(async () => {
    const [nextAlbums, nextInvitations] = await Promise.all([
      getAlbums(),
      getInvitations(),
    ]);
    setAlbums(nextAlbums);
    setInvitations(nextInvitations);
    setSelectedId((current) =>
      current && nextAlbums.some((album) => album.id === current)
        ? current
        : null,
    );
    setLoadError(false);
    setError("");
  }, []);
  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([getAlbums(), getInvitations()])
      .then(([nextAlbums, nextInvitations]) => {
        if (!active) return;
        setAlbums(nextAlbums);
        setInvitations(nextInvitations);
        setLoadError(false);
      })
      .catch((loadError) => {
        if (active) {
          setLoadError(true);
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Your albums could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  const retryDashboard = async () => {
    setLoading(true);
    setError("");
    try {
      await refreshDashboard();
    } catch (loadError) {
      setLoadError(true);
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Your albums could not be loaded.",
      );
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);
  useEffect(() => {
    if (!dialog) return;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setDialog(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [dialog]);
  const filteredAlbums = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query
      ? albums.filter((album) => album.name.toLowerCase().includes(query))
      : albums;
  }, [albums, search]);
  const submitCreateAlbum = async (event) => {
    event.preventDefault();
    const usernames = [
      ...new Set(
        usernameInput
          .split(/[,\s]+/)
          .map((item) => item.trim().replace(/^@/, ""))
          .filter(Boolean),
      ),
    ];
    const expectedCount = albumKind === "friends" ? 1 : 2;
    if (
      usernames.length < expectedCount ||
      (albumKind === "friends" && usernames.length !== 1)
    ) {
      setError(
        albumKind === "friends"
          ? "A friends album needs exactly one invited person."
          : "A group album needs at least two invited people.",
      );
      return;
    }
    setSaving(true);
    setError("");
    try {
      const created = await createAlbum(albumName.trim(), usernames);
      await refreshDashboard();
      if (created?.id) setSelectedId(created.id);
      setDialog(null);
      setAlbumName("");
      setUsernameInput("");
      setToast(`Invitations sent for ${created?.name || albumName.trim()}.`);
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : "The album could not be created.",
      );
    } finally {
      setSaving(false);
    }
  };
  const submitRenameAlbum = async (event) => {
    event.preventDefault();
    if (!selectedAlbum || !albumName.trim()) return;
    setSaving(true);
    setError("");
    try {
      await renameAlbum(selectedAlbum.id, albumName.trim());
      await refreshDashboard();
      setDialog(null);
      setToast("Album name updated.");
    } catch (renameError) {
      setError(
        renameError instanceof Error
          ? renameError.message
          : "The album name could not be updated.",
      );
    } finally {
      setSaving(false);
    }
  };
  const submitInvite = async (event) => {
    event.preventDefault();
    if (!selectedAlbum || !usernameInput.trim()) return;
    setSaving(true);
    setError("");
    try {
      await inviteToAlbum(
        selectedAlbum.id,
        usernameInput.trim().replace(/^@/, ""),
      );
      setDialog(null);
      setUsernameInput("");
      setToast("Invitation sent.");
      await refreshDashboard();
    } catch (inviteError) {
      setError(
        inviteError instanceof Error
          ? inviteError.message
          : "The invitation could not be sent.",
      );
    } finally {
      setSaving(false);
    }
  };
  const respond = async (invitation, accept) => {
    setBusyInvitation(invitation.id);
    setError("");
    try {
      await respondToInvitation(invitation.id, accept);
      await refreshDashboard();
      setToast(
        accept
          ? "You’re in. Album invitation accepted."
          : "Invitation declined.",
      );
    } catch (responseError) {
      setError(
        responseError instanceof Error
          ? responseError.message
          : "Your response could not be saved.",
      );
    } finally {
      setBusyInvitation(null);
    }
  };
  const openDialog = (name) => {
    setError("");
    setDialog(name);
  };
  const invitationName = (invitation) =>
    invitation.album_name ||
    albums.find((album) => album.id === invitation.album_id)?.name ||
    "A shared album";
  const canInvite =
    selectedAlbum &&
    (!selectedAlbum.owner_id || selectedAlbum.owner_id === user.id);
  const syncStatus = !selectedAlbum
    ? "Up to date"
    : syncState === "connected"
      ? "Live synced"
      : syncState === "connecting"
        ? "Connecting"
        : "Reconnecting";
  const syncConnected = !selectedAlbum || syncState === "connected";

  const openCreateDialog = () => {
    setAlbumKind("friends");
    setAlbumName("");
    setUsernameInput("");
    openDialog("create");
  };
  const showAlbums = () => {
    setView("albums");
    setSelectedId(null);
    setMobileMenuOpen(false);
  };
  const showInvitations = () => {
    setView("invitations");
    setSelectedId(null);
    setMobileMenuOpen(false);
  };
  const selectAlbum = (albumId) => {
    setView("albums");
    setSelectedId(albumId);
    setMobileMenuOpen(false);
  };
  const submitDialog =
    dialog === "create"
      ? submitCreateAlbum
      : dialog === "rename"
        ? submitRenameAlbum
        : submitInvite;
  const pageTitle =
    view === "invitations"
      ? "Invitations"
      : selectedAlbum?.name || "All albums";
  const firstName = user.display_name?.split(" ")[0] || user.username;

  return (
    <div className={STYLES.DASHBOARD_SHELL}>
      <Sidebar
        user={user}
        albums={albums}
        invitations={invitations}
        view={view}
        selectedId={selectedId}
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onShowAlbums={showAlbums}
        onShowInvitations={showInvitations}
        onSelectAlbum={selectAlbum}
        onCreateAlbum={openCreateDialog}
        onSignOut={onSignOut}
      />

      <main className={STYLES.DASHBOARD_MAIN}>
        <Topbar
          title={pageTitle}
          syncLabel={syncStatus}
          syncConnected={syncConnected}
          onOpenMenu={() => setMobileMenuOpen(true)}
        />

        <div className={STYLES.DASHBOARD_CONTENT}>
          {error && !dialog && (
            <div className={STYLES.DASHBOARD_ALERT} role="alert">
              <span>{error}</span>
              {loadError && (
                <button
                  className={`${SECONDARY_BUTTON} ${COMPACT_BUTTON_SIZE}`}
                  onClick={() => void retryDashboard()}
                >
                  Try again
                </button>
              )}
              <button
                className={STYLES.ALERT_DISMISS}
                onClick={() => setError("")}
                aria-label="Dismiss error"
              >
                <X size={16} />
              </button>
            </div>
          )}
          {loading ? (
            <div className={STYLES.DASHBOARD_LOADING}>
              <div className={LOADING_ORB} />
              <p>Gathering your moments…</p>
            </div>
          ) : view === "invitations" ? (
            <section className={STYLES.SECTION_ENTER}>
              <div className={STYLES.PAGE_INTRO}>
                <span className={STYLES.EYEBROW}>
                  YOUR PEOPLE ARE THINKING OF YOU
                </span>
                <h1 className={STYLES.PAGE_TITLE}>Invitations</h1>
                <p className={STYLES.PAGE_TEXT}>
                  New shared albums, just for you.
                </p>
              </div>
              {loadError ? (
                <EmptyState
                  icon={<CircleHelp size={24} />}
                  title="Invitations couldn’t load"
                  body="Check your connection and try again."
                  action={
                    <button
                      className={PRIMARY_BUTTON}
                      onClick={() => void retryDashboard()}
                    >
                      Try again
                    </button>
                  }
                />
              ) : invitations.length ? (
                <div className={STYLES.INVITATION_LIST}>
                  {invitations.map((invitation) => {
                    const inviter =
                      invitation.inviter_username ||
                      invitation.inviter?.username;
                    return (
                      <article
                        className={STYLES.INVITATION_CARD}
                        key={invitation.id}
                      >
                        <div className={STYLES.INVITATION_ART}>
                          <ImagePlus size={22} />
                        </div>
                        <div className={STYLES.INVITATION_INFO}>
                          <b className={STYLES.INVITATION_TITLE}>
                            {invitationName(invitation)}
                          </b>
                          <span className={STYLES.INVITATION_TEXT}>
                            {inviter
                              ? `@${inviter} invited you`
                              : "You’ve been invited to join"}
                          </span>
                          <small className={STYLES.INVITATION_DATE}>
                            {formatDate(invitation.created_at)}
                          </small>
                        </div>
                        <div className={STYLES.INVITATION_ACTIONS}>
                          <button
                            className={STYLES.DECLINE_BUTTON}
                            disabled={busyInvitation === invitation.id}
                            onClick={() => void respond(invitation, false)}
                          >
                            Not now
                          </button>
                          <button
                            className={STYLES.ACCEPT_BUTTON}
                            disabled={busyInvitation === invitation.id}
                            onClick={() => void respond(invitation, true)}
                          >
                            {busyInvitation === invitation.id ? (
                              "Saving…"
                            ) : (
                              <>
                                Join album <ArrowRight size={15} />
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  icon={<Send size={24} />}
                  title="No invitations yet"
                  body="When someone invites you to an album, you’ll find it here."
                />
              )}
            </section>
          ) : selectedAlbum ? (
            <section className={STYLES.SECTION_ENTER}>
              <div className={STYLES.DETAIL_HEADING}>
                <button
                  className={STYLES.BACK_BUTTON}
                  onClick={() => setSelectedId(null)}
                >
                  <ArrowLeft size={15} /> All albums
                </button>
                <div className={STYLES.DETAIL_TITLE_ROW}>
                  <div className={STYLES.DETAIL_TITLE_GROUP}>
                    <h1 className={STYLES.DETAIL_TITLE}>
                      {selectedAlbum.name}
                    </h1>
                    <span className={STYLES.DETAIL_BADGE}>
                      {isFriendsAlbum(selectedAlbum)
                        ? "Friends album"
                        : "Group album"}
                    </span>
                  </div>
                  <div className={STYLES.DETAIL_ACTIONS}>
                    <button
                      className={`${SECONDARY_BUTTON} ${STYLES.DETAIL_SECONDARY_PHONE}`}
                      onClick={() => {
                        setAlbumName(selectedAlbum.name);
                        openDialog("rename");
                      }}
                    >
                      <Pencil size={15} />
                      <span className={STYLES.HIDE_ON_TABLET}>Edit name</span>
                    </button>
                    {canInvite && (
                      <button
                        className={`${PRIMARY_BUTTON} ${COMPACT_BUTTON_SIZE} ${STYLES.DETAIL_PRIMARY_PHONE}`}
                        onClick={() => {
                          setUsernameInput("");
                          openDialog("invite");
                        }}
                      >
                        <UserRoundPlus size={16} className="shrink-0" />
                        <span className={STYLES.HIDE_ON_PHONE}>
                          Invite someone
                        </span>
                      </button>
                    )}
                  </div>
                </div>
                <div className={STYLES.ALBUM_META}>
                  <span className={STYLES.ALBUM_META_ITEM}>
                    <Users size={15} /> {albumMemberCount(selectedAlbum)}{" "}
                    members
                  </span>
                  <span className={STYLES.ALBUM_META_ITEM}>
                    <Clock3 size={14} /> Updated{" "}
                    {formatDate(selectedAlbum.updated_at)}
                  </span>
                  <span className={STYLES.ALBUM_LIVE}>
                    <i className={STYLES.ALBUM_LIVE_DOT} /> Live shared album
                  </span>
                </div>
              </div>
              <MediaGallery
                key={selectedAlbum.id}
                album={selectedAlbum}
                token={token}
                userId={user.id}
                onError={setError}
                onToast={setToast}
                onAlbumUpdated={refreshDashboard}
                onSyncState={setSyncState}
              />
            </section>
          ) : (
            <section className={STYLES.SECTION_ENTER}>
              <div className={STYLES.WELCOME}>
                <div className={STYLES.WELCOME_TEXT}>
                  <span className={STYLES.EYEBROW}>
                    A LITTLE SPACE FOR YOUR PEOPLE
                  </span>
                  <h1 className={STYLES.WELCOME_TITLE}>
                    Your moments, {firstName}.
                  </h1>
                  <p className={STYLES.WELCOME_SUBTITLE}>
                    Life is better when the good bits are shared.
                  </p>
                </div>
                <div className={STYLES.WELCOME_ART} aria-hidden="true">
                  <div className={STYLES.WELCOME_SUN} />
                  <div className={STYLES.WELCOME_HILL_BACK} />
                  <div className={STYLES.WELCOME_HILL_FRONT} />
                  <span className={STYLES.WELCOME_HEART}>♥</span>
                </div>
              </div>
              <div className={STYLES.HOME_TOOLBAR}>
                <div>
                  <h2 className={STYLES.SECTION_TITLE}>
                    Your albums{" "}
                    <span className={STYLES.SECTION_COUNT}>
                      {albums.length}
                    </span>
                  </h2>
                  <p className={STYLES.SECTION_SUBTITLE}>
                    Little collections, made together.
                  </p>
                </div>
                <div className={STYLES.HOME_TOOLS}>
                  <label className={STYLES.SEARCH_FIELD}>
                    <Search size={16} />
                    <input
                      className={STYLES.SEARCH_INPUT}
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Find an album"
                    />
                  </label>
                  <button
                    className={`${PRIMARY_BUTTON} ${COMPACT_BUTTON_SIZE} ${STYLES.COMPACT_PHONE_BUTTON}`}
                    onClick={openCreateDialog}
                  >
                    <Plus size={17} /> New album
                  </button>
                </div>
              </div>
              {loadError ? (
                <EmptyState
                  icon={<CircleHelp size={24} />}
                  title="Your albums couldn’t load"
                  body="Check your connection and try again."
                  action={
                    <button
                      className={PRIMARY_BUTTON}
                      onClick={() => void retryDashboard()}
                    >
                      Try again
                    </button>
                  }
                />
              ) : filteredAlbums.length ? (
                <div className={STYLES.ALBUM_GRID}>
                  {filteredAlbums.map((album, index) => (
                    <button
                      className={STYLES.ALBUM_CARD}
                      style={{
                        animationDelay: `${Math.min(index, 5) * 0.04}s`,
                      }}
                      key={album.id}
                      onClick={() => selectAlbum(album.id)}
                    >
                      <div
                        className={`${STYLES.ALBUM_COVER_BASE} ${STYLES.ALBUM_COVER_COLORS[index % STYLES.ALBUM_COVER_COLORS.length]}`}
                      >
                        {album.cover_url ? (
                          <img
                            className={STYLES.ALBUM_COVER_IMAGE}
                            src={album.cover_url}
                            alt=""
                          />
                        ) : (
                          <div className={STYLES.COVER_ART}>
                            <span className={STYLES.COVER_ART_INITIALS}>
                              {albumInitials(album.name)}
                            </span>
                            {STYLES.COVER_ART_CIRCLES.map((circle) => (
                              <i key={circle} className={circle} />
                            ))}
                          </div>
                        )}
                        <span className={STYLES.COVER_KIND}>
                          {isFriendsAlbum(album) ? "FRIENDS" : "GROUP"}
                        </span>
                        <span className={STYLES.COVER_ARROW}>
                          <ArrowRight size={16} />
                        </span>
                      </div>
                      <div className={STYLES.ALBUM_CARD_INFO}>
                        <div className={STYLES.ALBUM_CARD_TEXT}>
                          <h3 className={STYLES.ALBUM_CARD_TITLE}>
                            {album.name}
                          </h3>
                          <span className={STYLES.ALBUM_CARD_MEMBERS}>
                            <Users size={13} /> {albumMemberCount(album)} people
                          </span>
                        </div>
                        <span className={STYLES.ALBUM_CARD_COUNT}>
                          {album.media_count ?? "—"}{" "}
                          <small className={STYLES.ALBUM_CARD_COUNT_LABEL}>
                            moments
                          </small>
                        </span>
                      </div>
                    </button>
                  ))}
                  <button
                    className={STYLES.CREATE_ALBUM_CARD}
                    onClick={openCreateDialog}
                  >
                    <span className={STYLES.CREATE_ALBUM_ICON}>
                      <Plus size={20} />
                    </span>
                    <b className={STYLES.CREATE_ALBUM_TITLE}>
                      Start a new album
                    </b>
                    <span className={STYLES.CREATE_ALBUM_TEXT}>
                      Friends, family, your favorite people.
                    </span>
                  </button>
                </div>
              ) : (
                <EmptyState
                  icon={<Images size={24} />}
                  title={
                    search ? "No albums found" : "Your first album is waiting"
                  }
                  body={
                    search
                      ? "Try another name or clear the search."
                      : "Make a space for your favorite people and their favorite moments."
                  }
                  action={
                    !search ? (
                      <button
                        className={PRIMARY_BUTTON}
                        onClick={openCreateDialog}
                      >
                        <Plus size={16} /> Create an album
                      </button>
                    ) : undefined
                  }
                />
              )}
              <div className={STYLES.HOME_FOOTER}>
                <span className={STYLES.FOOTER_NOTE}>
                  <span className={STYLES.FOOTER_HEART}>♥</span> Made for the
                  moments that matter
                </span>
                <button className={STYLES.FOOTER_SIGN_OUT} onClick={onSignOut}>
                  Sign out <ArrowDownLeft size={14} />
                </button>
              </div>
            </section>
          )}
        </div>
      </main>

      {dialog && (
        <AlbumDialog
          dialog={dialog}
          albumTitle={selectedAlbum?.name}
          albumKind={albumKind}
          albumName={albumName}
          usernameInput={usernameInput}
          error={error}
          saving={saving}
          onKindChange={(kind) => {
            setAlbumKind(kind);
            setError("");
          }}
          onAlbumNameChange={setAlbumName}
          onUsernameChange={setUsernameInput}
          onSubmit={submitDialog}
          onClose={() => setDialog(null)}
        />
      )}
      <Toast message={toast} />
    </div>
  );
};
