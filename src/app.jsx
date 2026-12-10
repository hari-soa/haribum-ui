import { useCallback, useEffect, useState } from "react";
import { AlbumDashboard } from "./pages/albums_page";
import { SignInPage } from "./pages/sign_in_page";
import { getStoredToken, saveToken } from "./services/api_client";
import {
  getCurrentUser,
  signInWithProvider,
  updateUsername,
} from "./services/auth_api";
import { APP_LOADING, LOADING_ORB } from "./styles/app_styles";
import { isProvisionalUsername } from "./utils/username_rules";
const App = () => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => getStoredToken());
  const [loading, setLoading] = useState(Boolean(getStoredToken()));
  const [authError, setAuthError] = useState("");
  useEffect(() => {
    if (!token) return;
    getCurrentUser()
      .then(setUser)
      .catch((error) => {
        saveToken(null);
        setToken(null);
        setAuthError(
          error instanceof Error
            ? error.message
            : "Your session has expired. Please sign in again.",
        );
      })
      .finally(() => setLoading(false));
  }, [token]);
  const signIn = useCallback(async (provider, idToken) => {
    setAuthError("");
    try {
      const result = await signInWithProvider(provider, idToken);
      const accessToken = result.access_token || result.token;
      if (!accessToken)
        throw new Error("The API did not return an access token.");
      saveToken(accessToken);
      setToken(accessToken);
      setUser(result.user || (await getCurrentUser()));
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : "Sign-in failed. Please try again.",
      );
    }
  }, []);
  const finishUsername = useCallback(async (username) => {
    await updateUsername(username);
    const updatedUser = await getCurrentUser();
    setUser(updatedUser);
  }, []);
  const signOut = () => {
    saveToken(null);
    setToken(null);
    setUser(null);
  };
  if (loading) {
    return (
      <main className={APP_LOADING}>
        <div className={LOADING_ORB} />
        <p>Finding your albums…</p>
      </main>
    );
  }
  if (!token || !user) {
    return <SignInPage onSignIn={signIn} error={authError} />;
  }
  return !isProvisionalUsername(user.username) ? (
    <AlbumDashboard user={user} token={token} onSignOut={signOut} />
  ) : (
    <SignInPage onSetUsername={finishUsername} user={user} error={authError} />
  );
};
export default App;
