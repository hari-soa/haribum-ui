import {
  ArrowRight,
  ImagePlus,
  Pencil,
  UserRoundPlus,
  Users,
  X,
} from "lucide-react";
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from "../../styles/button_styles";
import {
  DIALOG_ACTIONS,
  DIALOG_CARD,
  DIALOG_CLOSE,
  DIALOG_ERROR,
  DIALOG_EYEBROW,
  DIALOG_HELP,
  DIALOG_ICON,
  DIALOG_INPUT,
  DIALOG_LABEL,
  DIALOG_SCRIM,
  DIALOG_TEXT,
  DIALOG_TITLE,
  KIND_BUTTON_BASE,
  KIND_BUTTON_IDLE,
  KIND_BUTTON_SELECTED,
  KIND_HINT,
  KIND_ICON,
  KIND_PICKER,
  KIND_TITLE,
  USERNAME_FIELD,
  USERNAME_WRAP,
} from "../../styles/album_dialog_styles";

const DIALOG_COPY = {
  create: {
    eyebrow: "MAKE A LITTLE SPACE",
    title: "Start an album",
    text: "Choose who it’s for. We’ll send them an invitation.",
    submit: "Send invitations",
    icon: <ImagePlus size={21} />,
  },
  invite: {
    eyebrow: "THE MORE THE MERRIER",
    title: "Invite someone",
    submit: "Send invitation",
    icon: <UserRoundPlus size={20} />,
  },
  rename: {
    eyebrow: "MAKE IT YOURS",
    title: "Edit album name",
    text: "A new name, same favorite people.",
    submit: "Save changes",
    icon: <Pencil size={20} />,
  },
};

export const AlbumDialog = ({
  dialog,
  albumTitle,
  albumKind,
  albumName,
  usernameInput,
  error,
  saving,
  onKindChange,
  onAlbumNameChange,
  onUsernameChange,
  onSubmit,
  onClose,
}) => {
  const copy = DIALOG_COPY[dialog];
  const text =
    dialog === "invite"
      ? `Invite someone to ${albumTitle || "this album"} by their unique username.`
      : copy.text;
  const needsName = dialog === "create" || dialog === "rename";
  const needsUsername = dialog === "create" || dialog === "invite";
  const disabled =
    saving ||
    (needsName && !albumName.trim()) ||
    (dialog === "invite" && !usernameInput.trim());

  return (
    <div
      className={DIALOG_SCRIM}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        className={DIALOG_CARD}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-heading"
        onSubmit={onSubmit}
      >
        <button
          className={DIALOG_CLOSE}
          type="button"
          aria-label="Close"
          onClick={onClose}
        >
          <X size={18} />
        </button>
        <span className={DIALOG_ICON}>{copy.icon}</span>
        <span className={DIALOG_EYEBROW}>{copy.eyebrow}</span>
        <h2 id="modal-heading" className={DIALOG_TITLE}>
          {copy.title}
        </h2>
        <p className={DIALOG_TEXT}>{text}</p>
        {dialog === "create" && (
          <div className={KIND_PICKER}>
            <button
              type="button"
              className={`${KIND_BUTTON_BASE} ${albumKind === "friends" ? KIND_BUTTON_SELECTED : KIND_BUTTON_IDLE}`}
              onClick={() => onKindChange("friends")}
            >
              <span className={KIND_ICON}>☺</span>
              <b className={KIND_TITLE}>Just us two</b>
              <small className={KIND_HINT}>
                For a friend or favorite person
              </small>
            </button>
            <button
              type="button"
              className={`${KIND_BUTTON_BASE} ${albumKind === "group" ? KIND_BUTTON_SELECTED : KIND_BUTTON_IDLE}`}
              onClick={() => onKindChange("group")}
            >
              <Users size={19} className={KIND_ICON} />
              <b className={KIND_TITLE}>A little group</b>
              <small className={KIND_HINT}>For 2 or more invitees</small>
            </button>
          </div>
        )}
        {needsName && (
          <label className={DIALOG_LABEL}>
            Album name
            <input
              className={DIALOG_INPUT}
              value={albumName}
              onChange={(event) => onAlbumNameChange(event.target.value)}
              placeholder="e.g. Sunday people"
              maxLength={70}
              autoFocus
            />
          </label>
        )}
        {needsUsername && (
          <label className={DIALOG_LABEL}>
            {dialog === "create"
              ? `Invite ${albumKind === "friends" ? "a friend" : "people"}`
              : "Their username"}
            <span className={USERNAME_WRAP}>
              <span>@</span>
              <input
                className={USERNAME_FIELD}
                value={usernameInput}
                onChange={(event) => onUsernameChange(event.target.value)}
                placeholder={
                  dialog === "create" && albumKind === "group"
                    ? "alex, sam, jamie"
                    : "theirname"
                }
                autoFocus={dialog === "invite"}
              />
            </span>
            {dialog === "create" && (
              <small className={DIALOG_HELP}>
                {albumKind === "friends"
                  ? "One invitee creates a friends album."
                  : "Use at least two usernames, separated by commas."}
              </small>
            )}
          </label>
        )}
        {error && (
          <div className={DIALOG_ERROR} role="alert">
            {error}
          </div>
        )}
        <div className={DIALOG_ACTIONS}>
          <button type="button" className={SECONDARY_BUTTON} onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className={`${PRIMARY_BUTTON} !min-h-[38px]`}
            disabled={disabled}
          >
            {saving ? "Saving…" : copy.submit}{" "}
            {!saving && <ArrowRight size={16} />}
          </button>
        </div>
      </form>
    </div>
  );
};
