import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import {
  ACCENT_TOKENS,
  DARK_THEME_TOKENS,
  LIGHT_THEME_TOKENS,
} from "../styles/theme_styles";

const THEME_CONTEXT = createContext(null);
const THEME_STORAGE_KEY = "haribum_theme";
const ACCENT_STORAGE_KEY = "haribum_accent";

export const ACCENTS = Object.entries(ACCENT_TOKENS).map(([name, tokens]) => ({
  name,
  value: tokens.light["--accent"],
}));

const applyTheme = (mode, accent) => {
  const root = document.documentElement;
  const tokens = {
    ...(mode === "dark" ? DARK_THEME_TOKENS : LIGHT_THEME_TOKENS),
    ...ACCENT_TOKENS[accent][mode],
  };
  Object.entries(tokens).forEach(([name, value]) =>
    root.style.setProperty(name, value),
  );
  root.style.colorScheme = mode;
  root.dataset.theme = mode;
  root.dataset.accent = accent;
};

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(() =>
    window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light",
  );
  const [accent, setAccent] = useState(
    () =>
      ACCENTS.find(
        (item) => item.name === window.localStorage.getItem(ACCENT_STORAGE_KEY),
      )?.name || "coral",
  );

  useLayoutEffect(() => {
    applyTheme(mode, accent);
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    window.localStorage.setItem(ACCENT_STORAGE_KEY, accent);
  }, [mode, accent]);

  const value = useMemo(
    () => ({
      mode,
      accent,
      toggleMode: () =>
        setMode((current) => (current === "light" ? "dark" : "light")),
      setAccent,
    }),
    [mode, accent],
  );

  return (
    <THEME_CONTEXT.Provider value={value}>{children}</THEME_CONTEXT.Provider>
  );
};

export const useTheme = () => {
  const value = useContext(THEME_CONTEXT);
  if (!value) throw new Error("useTheme must be used within ThemeProvider.");
  return value;
};
