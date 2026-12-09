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
import "../styles/sign_in.css";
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
  return (
    <main className="signin_page min-h-screen">
      <section className="signin_visual">
        <div className="signin_brand">
          <span className="brand_mark">
            <ImagePlus size={19} strokeWidth={2.2} />
          </span>
          <span>haribum</span>
        </div>
        <div
          className="visual_mosaic"
          role="img"
          aria-label="A collection of shared travel and family photos"
        >
          <div className="mosaic_photo photo_one">
            <span>the good days</span>
          </div>
          <div className="mosaic_photo photo_two" />
          <div className="mosaic_photo photo_three">
            <span>summer '24</span>
          </div>
          <div className="mosaic_photo photo_four" />
          <div className="mosaic_note">
            <Sparkles size={16} />
            <span>
              little moments,
              <br />
              kept together
            </span>
          </div>
        </div>
        <div className="visual_caption">
          <p>
            Some moments are too good
            <br />
            to keep to yourself.
          </p>
          <span>Make a place for them. Bring your people.</span>
        </div>
        <div className="visual_dots">
          <i />
          <i />
          <i />
          <i />
        </div>
      </section>

      <section className="signin_content">
        <div className="signin_topbar">
          <div className="mobile_brand">
            <span className="brand_mark">
              <ImagePlus size={17} />
            </span>
            haribum
          </div>
          <div className="signin_theme_actions">
            <button
              className="theme_mode_picker"
              onClick={toggleMode}
              title={
                mode === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
            >
              {mode === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <div className="theme_picker_wrap">
              <button
                className="theme_picker"
                onClick={() => setThemeOpen(!themeOpen)}
                aria-expanded={themeOpen}
              >
                <span
                  className="theme_color_dot"
                  style={{
                    backgroundColor: ACCENTS.find(
                      (item) => item.name === accent,
                    )?.value,
                  }}
                />
                Customize <ChevronDown size={15} />
              </button>
              {themeOpen && (
                <div className="theme_menu">
                  {ACCENTS.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => {
                        setAccent(item.name);
                        setThemeOpen(false);
                      }}
                    >
                      <span
                        className="theme_color_dot"
                        style={{ backgroundColor: item.value }}
                      />
                      {item.name}
                      {item.name === accent && <Check size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="signin_card">
          <span className="eyebrow">
            {needsUsername ? "ONE LAST THING" : "YOUR PEOPLE, YOUR MOMENTS"}
          </span>
          <h1>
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
          <p className="signin_intro">
            {needsUsername
              ? "Your friends can use it to invite you to their shared albums."
              : "Shared albums for all the life happening in between."}
          </p>

          {needsUsername ? (
            <form className="username_form" onSubmit={submitUsername}>
              <label htmlFor="username">Your unique username</label>
              <div className="username_input_wrap">
                <span>@</span>
                <input
                  id="username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="yourname"
                  autoComplete="username"
                  autoFocus
                />
              </div>
              <span className="input_hint">
                3–30 characters · letters, numbers, and _
              </span>
              {usernameError && <p className="form_error">{usernameError}</p>}
              <button
                className="primary_button"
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
            <div className="provider_actions">
              <div className="google_button_wrap">
                {GOOGLE_CLIENT_ID ? (
                  <div ref={googleButton} className="google_button_mount" />
                ) : (
                  <button className="provider_button google_disabled" disabled>
                    <GoogleMark />
                    Continue with Google
                  </button>
                )}
              </div>
              <button
                className="provider_button"
                onClick={handleAppleSignIn}
                disabled={!APPLE_CLIENT_ID || !onSignIn || providerBusy}
              >
                <AppleMark />
                {providerBusy ? "Connecting to Apple…" : "Continue with Apple"}
              </button>
              {!GOOGLE_CLIENT_ID && (
                <p className="provider_setup">
                  <LockKeyhole size={13} /> Google sign-in needs a configured
                  client ID.
                </p>
              )}
              {!APPLE_CLIENT_ID && (
                <p className="provider_setup">
                  <LockKeyhole size={13} /> Apple sign-in needs a configured
                  service ID.
                </p>
              )}
              <p className="signin_terms">
                Only invited members can see your shared albums.
              </p>
            </div>
          )}

          {(error || providerError) && (
            <div className="signin_error" role="alert">
              {providerError || error}
            </div>
          )}
          {user?.display_name && (
            <p className="signed_in_as">
              Signed in as {user.display_name}
              {user.email ? ` · ${user.email}` : ""}
            </p>
          )}
        </div>

        <footer className="signin_footer">
          <span>
            <LockKeyhole size={14} /> Private by nature
          </span>
          <span>
            Made for your inner circle <span className="footer_heart">♥</span>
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
