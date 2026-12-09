import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  ImagePlus,
  Images,
  LogOut,
  Menu,
  Moon,
  Pencil,
  Plus,
  Search,
  Send,
  Settings2,
  Sun,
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
import { ACCENTS, useTheme } from "../context/theme_context";
import { EmptyState } from "../components/empty_state";
import { MediaGallery } from "../components/media_gallery";
import "../styles/albums_page.css";
const SIDEBAR_CLASSES = "dashboard_sidebar";
const formatDate = (value) => {
  if (!value) return "Recently";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(date);
};
const albumInitials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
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
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [syncState, setSyncState] = useState("connected");
  const { mode, accent, toggleMode, setAccent } = useTheme();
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
    setThemeMenuOpen(false);
    setDialog(name);
  };
  const albumAvatar = (album) => {
    if (album.cover_url) return <img src={album.cover_url} alt="" />;
    return <span>{albumInitials(album.name)}</span>;
  };
  const invitationName = (invitation) =>
    invitation.album_name ||
    albums.find((album) => album.id === invitation.album_id)?.name ||
    "A shared album";
  const canInvite =
    selectedAlbum &&
    (!selectedAlbum.owner_id || selectedAlbum.owner_id === user.id);
  const isFriendsAlbum = (album) =>
    (album.member_count || album.members?.length || 2) === 2;
  const syncStatus = !selectedAlbum
    ? "Up to date"
    : syncState === "connected"
      ? "Live synced"
      : syncState === "connecting"
        ? "Connecting"
        : "Reconnecting";
  const syncClass =
    !selectedAlbum || syncState === "connected"
      ? "sync_connected"
      : syncState === "connecting"
        ? "sync_connecting"
        : "sync_paused";
  return (
    <div className="dashboard_shell min-h-screen">
      <aside
        className={`${SIDEBAR_CLASSES} ${mobileMenuOpen ? "sidebar_open" : ""}`}
      >
        <div className="sidebar_brand">
          <span className="brand_mark">
            <ImagePlus size={18} />
          </span>
          <span>haribum</span>
          <button
            className="mobile_close"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={18} />
          </button>
        </div>
        <button
          className="new_album_button"
          onClick={() => {
            setAlbumKind("friends");
            setUsernameInput("");
            setAlbumName("");
            openDialog("create");
          }}
        >
          <Plus size={17} strokeWidth={2.5} /> New album
        </button>
        <div className="sidebar_section_heading">
          <span>YOUR SPACE</span>
        </div>
        <nav className="sidebar_nav">
          <button
            className={view === "albums" && !selectedAlbum ? "nav_active" : ""}
            onClick={() => {
              setView("albums");
              setSelectedId(null);
              setMobileMenuOpen(false);
            }}
          >
            <Images size={17} />
            <span>All albums</span>
            <span className="nav_count">{albums.length}</span>
          </button>
          <button
            className={view === "invitations" ? "nav_active" : ""}
            onClick={() => {
              setView("invitations");
              setSelectedId(null);
              setMobileMenuOpen(false);
            }}
          >
            <Bell size={17} />
            <span>Invitations</span>
            {invitations.length > 0 && (
              <span className="nav_badge">{invitations.length}</span>
            )}
          </button>
        </nav>
        <div className="sidebar_album_heading">
          <span>ALBUMS</span>
          <button
            aria-label="Create album"
            onClick={() => {
              setAlbumKind("friends");
              setUsernameInput("");
              setAlbumName("");
              openDialog("create");
            }}
          >
            <Plus size={15} />
          </button>
        </div>
        <nav className="album_nav">
          {albums.map((album, index) => (
            <button
              key={album.id}
              className={
                selectedId === album.id && view === "albums"
                  ? "album_nav_active"
                  : ""
              }
              onClick={() => {
                setView("albums");
                setSelectedId(album.id);
                setMobileMenuOpen(false);
              }}
            >
              <span className={`album_nav_thumb thumb_color_${index % 5}`}>
                {albumAvatar(album)}
              </span>
              <span className="album_nav_name">{album.name}</span>
            </button>
          ))}
          {albums.length === 0 && (
            <p className="sidebar_empty">Your albums will show up here.</p>
          )}
        </nav>
        <div className="sidebar_bottom">
          <div className="profile_card">
            {user.avatar_url ? (
              <img className="profile_avatar" src={user.avatar_url} alt="" />
            ) : (
              <span className="profile_avatar profile_initial">
                {(user.display_name || user.username || "Y")
                  .slice(0, 1)
                  .toUpperCase()}
              </span>
            )}
            <span className="profile_details">
              <b>{user.display_name || user.username}</b>
              <small>@{user.username}</small>
            </span>
            <button
              className="profile_more"
              aria-label="Sign out"
              title="Sign out"
              onClick={onSignOut}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      <main className="dashboard_main">
        <header className="dashboard_topbar">
          <button
            className="mobile_menu_button"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={21} />
          </button>
          <div className="breadcrumb">
            <span>My space</span>
            <ChevronRight size={14} />
            <b>
              {view === "invitations"
                ? "Invitations"
                : selectedAlbum?.name || "All albums"}
            </b>
          </div>
          <div className="topbar_actions">
            <span className={`sync_status ${syncClass}`}>
              <i /> {syncStatus}
            </span>
            <button
              className="icon_button theme_mode_button"
              onClick={toggleMode}
              title={
                mode === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
            >
              {mode === "light" ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <div className="accent_picker">
              <button
                className="icon_button"
                aria-label="Customize theme"
                title="Customize theme"
                onClick={() => setThemeMenuOpen((current) => !current)}
              >
                <Settings2 size={17} />
              </button>
              {themeMenuOpen && (
                <div className="accent_menu">
                  {ACCENTS.map((item) => (
                    <button
                      key={item.name}
                      aria-label={`${item.name} accent`}
                      onClick={() => {
                        setAccent(item.name);
                        setThemeMenuOpen(false);
                      }}
                    >
                      <i style={{ backgroundColor: item.value }} />
                      {item.name}
                      {item.name === accent && <Check size={13} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              className="help_button"
              title="Your albums are only visible to invited members"
            >
              <CircleHelp size={17} />
            </button>
          </div>
        </header>

        <div className="dashboard_content">
          {error && !dialog && (
            <div className="dashboard_alert" role="alert">
              <span>{error}</span>
              {loadError && (
                <button
                  className="secondary_button compact_button"
                  onClick={() => void retryDashboard()}
                >
                  Try again
                </button>
              )}
              <button onClick={() => setError("")} aria-label="Dismiss error">
                <X size={16} />
              </button>
            </div>
          )}
          {loading ? (
            <div className="dashboard_loading">
              <div className="loading_orb" />
              <p>Gathering your moments…</p>
            </div>
          ) : view === "invitations" ? (
            <section className="invitations_page">
              <div className="page_intro">
                <span className="eyebrow">YOUR PEOPLE ARE THINKING OF YOU</span>
                <h1>Invitations</h1>
                <p>New shared albums, just for you.</p>
              </div>
              {loadError ? (
                <EmptyState
                  icon={<CircleHelp size={24} />}
                  title="Invitations couldn’t load"
                  body="Check your connection and try again."
                  action={
                    <button
                      className="primary_button"
                      onClick={() => void retryDashboard()}
                    >
                      Try again
                    </button>
                  }
                />
              ) : invitations.length ? (
                <div className="invitation_list">
                  {invitations.map((invitation) => (
                    <article className="invitation_card" key={invitation.id}>
                      <div className="invitation_art">
                        <ImagePlus size={22} />
                      </div>
                      <div className="invitation_info">
                        <b>{invitationName(invitation)}</b>
                        <span>
                          {invitation.inviter_username ||
                          invitation.inviter?.username
                            ? `@${invitation.inviter_username || invitation.inviter?.username} invited you`
                            : "You’ve been invited to join"}
                        </span>
                        <small>{formatDate(invitation.created_at)}</small>
                      </div>
                      <div className="invitation_actions">
                        <button
                          className="decline_button"
                          disabled={busyInvitation === invitation.id}
                          onClick={() => void respond(invitation, false)}
                        >
                          Not now
                        </button>
                        <button
                          className="accept_button"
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
                  ))}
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
            <section className="album_detail_page">
              <div className="album_detail_heading">
                <button
                  className="back_to_albums"
                  onClick={() => setSelectedId(null)}
                >
                  <ArrowLeft size={15} /> All albums
                </button>
                <div className="detail_title_row">
                  <div className="detail_title">
                    <h1>{selectedAlbum.name}</h1>
                    <span>
                      {isFriendsAlbum(selectedAlbum)
                        ? "Friends album"
                        : "Group album"}
                    </span>
                  </div>
                  <div className="detail_actions">
                    <button
                      className="secondary_button"
                      onClick={() => {
                        setAlbumName(selectedAlbum.name);
                        openDialog("rename");
                      }}
                    >
                      <Pencil size={15} />
                      <span>Edit name</span>
                    </button>
                    {canInvite && (
                      <button
                        className="primary_button compact_button"
                        onClick={() => {
                          setUsernameInput("");
                          openDialog("invite");
                        }}
                      >
                        <UserRoundPlus size={16} /> Invite someone
                      </button>
                    )}
                  </div>
                </div>
                <div className="album_meta">
                  <span>
                    <Users size={15} />{" "}
                    {selectedAlbum.member_count ||
                      selectedAlbum.members?.length ||
                      2}{" "}
                    members
                  </span>
                  <span>
                    <Clock3 size={14} /> Updated{" "}
                    {formatDate(selectedAlbum.updated_at)}
                  </span>
                  <span className="album_live">
                    <i /> Live shared album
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
            <section className="albums_home">
              <div className="home_welcome">
                <div>
                  <span className="eyebrow">
                    A LITTLE SPACE FOR YOUR PEOPLE
                  </span>
                  <h1>
                    {view === "albums"
                      ? `Your moments, ${user.display_name?.split(" ")[0] || user.username}.`
                      : "Your shared albums."}
                  </h1>
                  <p>Life is better when the good bits are shared.</p>
                </div>
                <div className="welcome_art" aria-hidden="true">
                  <div className="welcome_sun" />
                  <div className="welcome_hill hill_back" />
                  <div className="welcome_hill hill_front" />
                  <span>♥</span>
                </div>
              </div>
              <div className="home_toolbar">
                <div className="section_title">
                  <div>
                    <h2>
                      Your albums <span>{albums.length}</span>
                    </h2>
                    <p>Little collections, made together.</p>
                  </div>
                </div>
                <div className="home_tools">
                  <label className="search_field">
                    <Search size={16} />
                    <input
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Find an album"
                    />
                  </label>
                  <button
                    className="primary_button compact_button"
                    onClick={() => {
                      setAlbumKind("friends");
                      setAlbumName("");
                      setUsernameInput("");
                      openDialog("create");
                    }}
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
                      className="primary_button"
                      onClick={() => void retryDashboard()}
                    >
                      Try again
                    </button>
                  }
                />
              ) : filteredAlbums.length ? (
                <div className="album_grid">
                  {filteredAlbums.map((album, index) => (
                    <button
                      className="album_card"
                      key={album.id}
                      onClick={() => {
                        setView("albums");
                        setSelectedId(album.id);
                      }}
                    >
                      <div className={`album_cover cover_style_${index % 5}`}>
                        {album.cover_url ? (
                          <img src={album.cover_url} alt="" />
                        ) : (
                          <div className="cover_art">
                            <span>{albumInitials(album.name)}</span>
                            <i />
                            <i />
                            <i />
                          </div>
                        )}
                        <span className="cover_kind">
                          {isFriendsAlbum(album) ? "FRIENDS" : "GROUP"}
                        </span>
                        <span className="cover_arrow">
                          <ArrowRight size={16} />
                        </span>
                      </div>
                      <div className="album_card_info">
                        <div>
                          <h3>{album.name}</h3>
                          <span>
                            <Users size={13} />{" "}
                            {album.member_count || album.members?.length || 2}{" "}
                            people
                          </span>
                        </div>
                        <span className="album_card_count">
                          {album.media_count ?? "—"} <small>moments</small>
                        </span>
                      </div>
                    </button>
                  ))}
                  <button
                    className="create_album_card"
                    onClick={() => {
                      setAlbumKind("friends");
                      setAlbumName("");
                      setUsernameInput("");
                      openDialog("create");
                    }}
                  >
                    <span className="create_album_icon">
                      <Plus size={20} />
                    </span>
                    <b>Start a new album</b>
                    <span>Friends, family, your favorite people.</span>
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
                        className="primary_button"
                        onClick={() => {
                          setAlbumKind("friends");
                          openDialog("create");
                        }}
                      >
                        <Plus size={16} /> Create an album
                      </button>
                    ) : undefined
                  }
                />
              )}
              <div className="home_footer">
                <span>
                  <span className="footer_heart">♥</span> Made for the moments
                  that matter
                </span>
                <button onClick={onSignOut}>
                  Sign out <ArrowDownLeft size={14} />
                </button>
              </div>
            </section>
          )}
        </div>
      </main>

      {mobileMenuOpen && (
        <button
          className="mobile_scrim"
          aria-label="Close menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      {dialog && (
        <div
          className="modal_scrim"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialog(null);
          }}
        >
          <form
            className="modal_card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-heading"
            onSubmit={
              dialog === "create"
                ? submitCreateAlbum
                : dialog === "rename"
                  ? submitRenameAlbum
                  : submitInvite
            }
          >
            <button
              className="modal_close"
              type="button"
              aria-label="Close"
              onClick={() => setDialog(null)}
            >
              <X size={18} />
            </button>
            <span className="modal_icon">
              {dialog === "rename" ? (
                <Pencil size={20} />
              ) : dialog === "invite" ? (
                <UserRoundPlus size={20} />
              ) : (
                <ImagePlus size={21} />
              )}
            </span>
            <span className="eyebrow">
              {dialog === "create"
                ? "MAKE A LITTLE SPACE"
                : dialog === "invite"
                  ? "THE MORE THE MERRIER"
                  : "MAKE IT YOURS"}
            </span>
            <h2 id="modal-heading">
              {dialog === "create"
                ? "Start an album"
                : dialog === "invite"
                  ? "Invite someone"
                  : "Edit album name"}
            </h2>
            <p>
              {dialog === "create"
                ? "Choose who it’s for. We’ll send them an invitation."
                : dialog === "invite"
                  ? `Invite someone to ${selectedAlbum?.name || "this album"} by their unique username.`
                  : "A new name, same favorite people."}
            </p>
            {dialog === "create" && (
              <div className="album_kind_picker">
                <button
                  type="button"
                  className={albumKind === "friends" ? "kind_selected" : ""}
                  onClick={() => {
                    setAlbumKind("friends");
                    setError("");
                  }}
                >
                  <span className="kind_emoji">☺</span>
                  <b>Just us two</b>
                  <small>For a friend or favorite person</small>
                </button>
                <button
                  type="button"
                  className={albumKind === "group" ? "kind_selected" : ""}
                  onClick={() => {
                    setAlbumKind("group");
                    setError("");
                  }}
                >
                  <Users size={19} />
                  <b>A little group</b>
                  <small>For 2 or more invitees</small>
                </button>
              </div>
            )}
            {(dialog === "create" || dialog === "rename") && (
              <label className="modal_label">
                Album name
                <input
                  value={albumName}
                  onChange={(event) => setAlbumName(event.target.value)}
                  placeholder="e.g. Sunday people"
                  maxLength={70}
                  autoFocus
                />
              </label>
            )}
            {(dialog === "create" || dialog === "invite") && (
              <label className="modal_label">
                {dialog === "create"
                  ? `Invite ${albumKind === "friends" ? "a friend" : "people"}`
                  : "Their username"}
                <span className="username_modal_input">
                  <span>@</span>
                  <input
                    value={usernameInput}
                    onChange={(event) => setUsernameInput(event.target.value)}
                    placeholder={
                      dialog === "create" && albumKind === "group"
                        ? "alex, sam, jamie"
                        : "theirname"
                    }
                    autoFocus={dialog === "invite"}
                  />
                </span>
                {dialog === "create" && (
                  <small>
                    {albumKind === "friends"
                      ? "One invitee creates a friends album."
                      : "Use at least two usernames, separated by commas."}
                  </small>
                )}
              </label>
            )}
            {error && (
              <div className="modal_error" role="alert">
                {error}
              </div>
            )}
            <div className="modal_actions">
              <button
                type="button"
                className="secondary_button"
                onClick={() => setDialog(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="primary_button"
                disabled={
                  saving ||
                  ((dialog === "create" || dialog === "rename") &&
                    !albumName.trim()) ||
                  (dialog === "invite" && !usernameInput.trim())
                }
              >
                {saving
                  ? "Saving…"
                  : dialog === "create"
                    ? "Send invitations"
                    : dialog === "invite"
                      ? "Send invitation"
                      : "Save changes"}{" "}
                {!saving && <ArrowRight size={16} />}
              </button>
            </div>
          </form>
        </div>
      )}

      {toast && (
        <div className="toast_message" role="status" aria-live="polite">
          <Check size={16} />
          {toast}
        </div>
      )}
    </div>
  );
};
