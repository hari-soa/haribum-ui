import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ImagePlus,
  LockKeyhole,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { ACCENTS, useTheme } from "../context/theme_context";
import { isValidUsername } from "../utils/username_rules";
import {
  BRAND,
  BRAND_MARK,
  EYEBROW,
  FOOTER_HEART,
  FOOTER_NOTE,
  FORM_ERROR,
  GOOGLE_BUTTON_MOUNT,
  GOOGLE_BUTTON_WRAP,
  GOOGLE_DISABLED,
  INPUT_HINT,
  MOBILE_BRAND,
  MOSAIC_NOTE,
  MOSAIC_PHOTO,
  MOSAIC_PHOTO_LABEL,
  PROVIDER_ACTIONS,
  PROVIDER_BUTTON,
  PROVIDER_SETUP,
  SIGNED_IN_AS,
  SIGNIN_CARD,
  SIGNIN_CONTENT,
  SIGNIN_ERROR,
  SIGNIN_FOOTER,
  SIGNIN_INTRO,
  SIGNIN_PAGE,
  SIGNIN_TERMS,
  SIGNIN_TITLE,
  SIGNIN_TOPBAR,
  SIGNIN_VISUAL,
  SUBMIT_BUTTON,
  THEME_ACTIONS,
  THEME_COLOR_DOT,
  THEME_MENU,
  THEME_MENU_CHECK,
  THEME_MENU_ITEM,
  THEME_MODE_BUTTON,
  THEME_PICKER,
  THEME_PICKER_WRAP,
  USERNAME_AT,
  USERNAME_FORM,
  USERNAME_INPUT,
  USERNAME_INPUT_WRAP,
  USERNAME_LABEL,
  VISUAL_CAPTION,
  VISUAL_CAPTION_TEXT,
  VISUAL_CAPTION_TITLE,
  VISUAL_DOT,
  VISUAL_DOT_ACTIVE,
  VISUAL_DOTS,
  VISUAL_MOSAIC,
} from "../styles/sign_in_styles";

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const APPLE_CLIENT_ID = import.meta.env.VITE_APPLE_CLIENT_ID;
const APPLE_REDIRECT_URI =
  import.meta.env.VITE_APPLE_REDIRECT_URI || window.location.origin;
const GOOGLE_SCRIPT_URL = "https://accounts.google.com/gsi/client";
const APPLE_SCRIPT_URL =
  "https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js";
const loadScript = (source) =>
  new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${source}"]`);
    if (existing?.dataset.loaded === "true") {
      resolve();
      return;
    }
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Could not load the identity provider.")),
        { once: true },
      );
      return;
    }
    const script = document.createElement("script");
    script.src = source;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("Could not load the identity provider."));
    };
    document.head.appendChild(script);
  });

const MOSAIC_PHOTOS = [
  {
    key: "one",
    label: "the good days",
    image: "photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=85",
    className:
      "top-[6%] left-[6%] w-[51%] h-[57%] rounded-[17px_17px_17px_42px] -rotate-[5deg]",
  },
  {
    key: "two",
    label: "",
    image: "photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=600&q=85",
    className:
      "top-[18%] right-[3%] w-[40%] h-[48%] rounded-[18px_48px_18px_18px] rotate-[7deg] [animation-delay:.12s,1.12s]",
  },
  {
    key: "three",
    label: "summer '24",
    image: "photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=85",
    className:
      "bottom-[5%] left-[17%] w-[42%] h-[40%] rounded-[19px_19px_47px_19px] rotate-[4deg] [animation-delay:.2s,1.2s]",
  },
  {
    key: "four",
    label: "",
    image: "photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=85",
    className:
      "bottom-[4%] right-[5%] w-[36%] h-[36%] rounded-[47px_18px_18px_18px] -rotate-[6deg] [animation-delay:.28s,1.28s]",
  },
];

const UNSPLASH_BASE_URL = "https://images.unsplash.com/";

export const SignInPage = ({ onSignIn, onSetUsername, user, error }) => {
  const googleButton = useRef(null);
  const [providerError, setProviderError] = useState("");
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [savingUsername, setSavingUsername] = useState(false);
  const [providerBusy, setProviderBusy] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const { mode, accent, setAccent, toggleMode } = useTheme();
  const needsUsername = Boolean(onSetUsername);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID || !googleButton.current || !onSignIn) return;
    let active = true;
    loadScript(GOOGLE_SCRIPT_URL)
      .then(() => {
        if (!active || !googleButton.current || !window.google) return;
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => {
            if (response.credential)
              void onSignIn("google", response.credential);
          },
        });
        window.google.accounts.id.renderButton(googleButton.current, {
          theme: "outline",
          size: "large",
          shape: "rectangular",
          width: Math.min(320, googleButton.current.clientWidth || 320),
        });
      })
      .catch((loadError) =>
        setProviderError(
          loadError instanceof Error
            ? loadError.message
            : "Google sign-in is unavailable.",
        ),
      );
    return () => {
      active = false;
    };
  }, [onSignIn]);

  const handleAppleSignIn = async () => {
    if (!APPLE_CLIENT_ID || !onSignIn) return;
    setProviderError("");
    setProviderBusy(true);
    try {
      await loadScript(APPLE_SCRIPT_URL);
      if (!window.AppleID)
        throw new Error("Apple sign-in could not be initialized.");
      window.AppleID.auth.init({
        clientId: APPLE_CLIENT_ID,
        scope: "name email",
        redirectURI: APPLE_REDIRECT_URI,
        usePopup: true,
      });
      const response = await window.AppleID.auth.signIn();
      const idToken = response.authorization?.id_token;
      if (!idToken) throw new Error("Apple did not return an identity token.");
      await onSignIn("apple", idToken);
    } catch (signInError) {
      setProviderError(
        signInError instanceof Error
          ? signInError.message
          : "Apple sign-in could not be completed.",
      );
    } finally {
      setProviderBusy(false);
    }
  };

  const submitUsername = async (event) => {
    event.preventDefault();
    const normalized = username.trim().replace(/^@/, "");
    if (!isValidUsername(normalized)) {
      setUsernameError("Use 3–30 letters, numbers, or underscores.");
      return;
    }
    setSavingUsername(true);
    setUsernameError("");
    try {
      await onSetUsername?.(normalized);
    } catch (saveError) {
      setUsernameError(
        saveError instanceof Error
          ? saveError.message
          : "That username could not be saved.",
      );
    } finally {
      setSavingUsername(false);
    }
  };

  const accentColor = ACCENTS.find((item) => item.name === accent)?.value;

  return (
    <main className={SIGNIN_PAGE}>
      <section className={SIGNIN_VISUAL}>
        <div className={BRAND}>
          <span className={BRAND_MARK}>
            <ImagePlus size={19} strokeWidth={2.2} />
          </span>
          <span>haribum</span>
        </div>
        <div
          className={VISUAL_MOSAIC}
          role="img"
          aria-label="A collection of shared travel and family photos"
        >
          {MOSAIC_PHOTOS.map((photo) => (
            <div
              key={photo.key}
              className={`${MOSAIC_PHOTO} ${photo.className}`}
              style={{
                backgroundImage: `url(${UNSPLASH_BASE_URL}${photo.image})`,
              }}
            >
              {photo.label && (
                <span className={MOSAIC_PHOTO_LABEL}>{photo.label}</span>
              )}
            </div>
          ))}
          <div className={MOSAIC_NOTE}>
            <Sparkles size={16} />
            <span>
              little moments,
              <br />
              kept together
            </span>
          </div>
        </div>
        <div className={VISUAL_CAPTION}>
          <p className={VISUAL_CAPTION_TITLE}>
            Some moments are too good
            <br />
            to keep to yourself.
          </p>
          <span className={VISUAL_CAPTION_TEXT}>
            Make a place for them. Bring your people.
          </span>
        </div>
        <div className={VISUAL_DOTS}>
          <i className={VISUAL_DOT_ACTIVE} />
          <i className={VISUAL_DOT} />
          <i className={VISUAL_DOT} />
          <i className={VISUAL_DOT} />
        </div>
      </section>

      <section className={SIGNIN_CONTENT}>
        <div className={SIGNIN_TOPBAR}>
          <div className={MOBILE_BRAND}>
            <span className={BRAND_MARK}>
              <ImagePlus size={17} />
            </span>
            haribum
          </div>
          <div className={THEME_ACTIONS}>
            <button
              className={THEME_MODE_BUTTON}
              onClick={toggleMode}
              title={
                mode === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
            >
              {mode === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <div className={THEME_PICKER_WRAP}>
              <button
                className={THEME_PICKER}
                onClick={() => setThemeOpen(!themeOpen)}
                aria-expanded={themeOpen}
              >
                <span
                  className={THEME_COLOR_DOT}
                  style={{ backgroundColor: accentColor }}
                />
                Customize <ChevronDown size={15} />
              </button>
              {themeOpen && (
                <div className={THEME_MENU}>
                  {ACCENTS.map((item) => (
                    <button
                      key={item.name}
                      className={THEME_MENU_ITEM}
                      onClick={() => {
                        setAccent(item.name);
                        setThemeOpen(false);
                      }}
                    >
                      <span
                        className={THEME_COLOR_DOT}
                        style={{ backgroundColor: item.value }}
                      />
                      {item.name}
                      {item.name === accent && (
                        <Check size={14} className={THEME_MENU_CHECK} />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={SIGNIN_CARD}>
          <span className={EYEBROW}>
            {needsUsername ? "ONE LAST THING" : "YOUR PEOPLE, YOUR MOMENTS"}
          </span>
          <h1 className={SIGNIN_TITLE}>
            {needsUsername ? (
              "Pick your username"
            ) : (
              <>
                A little corner
                <br />
                for your people.
              </>
            )}
          </h1>
          <p className={SIGNIN_INTRO}>
            {needsUsername
              ? "Your friends can use it to invite you to their shared albums."
              : "Shared albums for all the life happening in between."}
          </p>

          {needsUsername ? (
            <form className={USERNAME_FORM} onSubmit={submitUsername}>
              <label className={USERNAME_LABEL} htmlFor="username">
                Your unique username
              </label>
              <div className={USERNAME_INPUT_WRAP}>
                <span className={USERNAME_AT}>@</span>
                <input
                  id="username"
                  className={USERNAME_INPUT}
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="yourname"
                  autoComplete="username"
                  autoFocus
                />
              </div>
              <span className={INPUT_HINT}>
                3–30 characters · letters, numbers, and _
              </span>
              {usernameError && <p className={FORM_ERROR}>{usernameError}</p>}
              <button
                className={SUBMIT_BUTTON}
                type="submit"
                disabled={savingUsername}
              >
                {savingUsername ? (
                  "Saving…"
                ) : (
                  <>
                    Save my username <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className={PROVIDER_ACTIONS}>
              <div className={GOOGLE_BUTTON_WRAP}>
                {GOOGLE_CLIENT_ID ? (
                  <div ref={googleButton} className={GOOGLE_BUTTON_MOUNT} />
                ) : (
                  <button
                    className={`${PROVIDER_BUTTON} ${GOOGLE_DISABLED}`}
                    disabled
                  >
                    <GoogleMark />
                    Continue with Google
                  </button>
                )}
              </div>
              <button
                className={PROVIDER_BUTTON}
                onClick={handleAppleSignIn}
                disabled={!APPLE_CLIENT_ID || !onSignIn || providerBusy}
              >
                <AppleMark />
                {providerBusy ? "Connecting to Apple…" : "Continue with Apple"}
              </button>
              {!GOOGLE_CLIENT_ID && (
                <p className={PROVIDER_SETUP}>
                  <LockKeyhole size={13} /> Google sign-in needs a configured
                  client ID.
                </p>
              )}
              {!APPLE_CLIENT_ID && (
                <p className={PROVIDER_SETUP}>
                  <LockKeyhole size={13} /> Apple sign-in needs a configured
                  service ID.
                </p>
              )}
              <p className={SIGNIN_TERMS}>
                Only invited members can see your shared albums.
              </p>
            </div>
          )}

          {(error || providerError) && (
            <div className={SIGNIN_ERROR} role="alert">
              {providerError || error}
            </div>
          )}
          {user?.display_name && (
            <p className={SIGNED_IN_AS}>
              Signed in as {user.display_name}
              {user.email ? ` · ${user.email}` : ""}
            </p>
          )}
        </div>

        <footer className={SIGNIN_FOOTER}>
          <span className={FOOTER_NOTE}>
            <LockKeyhole size={14} /> Private by nature
          </span>
          <span>
            Made for your inner circle <span className={FOOTER_HEART}>♥</span>
          </span>
        </footer>
      </section>
    </main>
  );
};

const GoogleMark = () => (
  <svg aria-hidden="true" viewBox="0 0 48 48" width="19" height="19">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      transform="translate(0 4)"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94a11.07 11.07 0 0 1-4.8 7.27l7.73 5.99c4.51-4.17 7.11-10.31 7.11-17.73Z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59a14.38 14.38 0 0 1 0-9.18l-7.98-6.19a23.95 23.95 0 0 0 0 21.56l7.98-6.19Z"
      transform="translate(0 4)"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.9-5.77l-7.73-5.99c-2.14 1.45-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
      transform="translate(0 -4)"
    />
  </svg>
);
const AppleMark = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 24"
    width="16"
    height="19"
    fill="currentColor"
  >
    <path d="M16.6 12.8c0-2.5 2-3.7 2.1-3.8a4.6 4.6 0 0 0-3.6-1.9c-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9a4.9 4.9 0 0 0-4.1 2.5c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8s1.9.8 3.3.8 2.3-1.2 3.1-2.5a11 11 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.9-4.2ZM14.1 5.5a4.5 4.5 0 0 0 1-3.2 4.6 4.6 0 0 0-3 1.5 4.2 4.2 0 0 0-1 3.1 3.8 3.8 0 0 0 3-1.4Z" />
  </svg>
);
