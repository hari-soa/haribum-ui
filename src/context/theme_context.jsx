import { createContext, useContext, useEffect, useMemo, useState } from "react";
const THEME_CONTEXT = createContext(null);
const THEME_STORAGE_KEY = "haribum_theme";
const ACCENT_STORAGE_KEY = "haribum_accent";
export const ACCENTS = [
  { name: "coral", value: "#eb795f" },
  { name: "lavender", value: "#9b82d4" },
  { name: "mint", value: "#4b9b7a" },
  { name: "blue", value: "#5885d8" },
];
export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(() =>
    window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light",
  );
  const [accent, setAccentState] = useState(
    () =>
      ACCENTS.find(
        (item) => item.name === window.localStorage.getItem(ACCENT_STORAGE_KEY),
      )?.name || "coral",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.dataset.accent = accent;
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    window.localStorage.setItem(ACCENT_STORAGE_KEY, accent);
  }, [mode, accent]);
  const value = useMemo(
    () => ({
      mode,
      accent,
      toggleMode: () =>
        setMode((current) => (current === "light" ? "dark" : "light")),
      setAccent: setAccentState,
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
