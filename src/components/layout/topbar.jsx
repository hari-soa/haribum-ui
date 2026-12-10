import { useState } from "react";
import {
  Check,
  ChevronRight,
  CircleHelp,
  Menu,
  Moon,
  Settings2,
  Sun,
} from "lucide-react";
import { ACCENTS, useTheme } from "../../context/theme_context";
import {
  ACCENT_CHECK,
  ACCENT_DOT,
  ACCENT_ITEM,
  ACCENT_MENU,
  ACCENT_PICKER,
  BREADCRUMB,
  BREADCRUMB_CHEVRON,
  BREADCRUMB_CURRENT,
  ICON_BUTTON,
  MENU_BUTTON,
  SYNC_DOT_BASE,
  SYNC_DOT_CONNECTED,
  SYNC_DOT_PAUSED,
  SYNC_STATUS,
  TOPBAR,
  TOPBAR_ACTIONS,
} from "../../styles/topbar_styles";

export const Topbar = ({ title, syncLabel, syncConnected, onOpenMenu }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { mode, accent, toggleMode, setAccent } = useTheme();
  return (
    <header className={TOPBAR}>
      <button
        className={MENU_BUTTON}
        aria-label="Open menu"
        onClick={onOpenMenu}
      >
        <Menu size={21} />
      </button>
      <div className={BREADCRUMB}>
        <span>My space</span>
        <ChevronRight size={14} className={BREADCRUMB_CHEVRON} />
        <b className={BREADCRUMB_CURRENT}>{title}</b>
      </div>
      <div className={TOPBAR_ACTIONS}>
        <span className={SYNC_STATUS}>
          <i
            className={`${SYNC_DOT_BASE} ${syncConnected ? SYNC_DOT_CONNECTED : SYNC_DOT_PAUSED}`}
          />{" "}
          {syncLabel}
        </span>
        <button
          className={ICON_BUTTON}
          onClick={toggleMode}
          title={
            mode === "light" ? "Switch to dark theme" : "Switch to light theme"
          }
        >
          {mode === "light" ? <Moon size={17} /> : <Sun size={17} />}
        </button>
        <div className={ACCENT_PICKER}>
          <button
            className={ICON_BUTTON}
            aria-label="Customize theme"
            title="Customize theme"
            onClick={() => setMenuOpen((current) => !current)}
          >
            <Settings2 size={17} />
          </button>
          {menuOpen && (
            <div className={ACCENT_MENU}>
              {ACCENTS.map((item) => (
                <button
                  key={item.name}
                  className={ACCENT_ITEM}
                  aria-label={`${item.name} accent`}
                  onClick={() => {
                    setAccent(item.name);
                    setMenuOpen(false);
                  }}
                >
                  <i
                    className={ACCENT_DOT}
                    style={{ backgroundColor: item.value }}
                  />
                  {item.name}
                  {item.name === accent && (
                    <Check size={13} className={ACCENT_CHECK} />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          className={ICON_BUTTON}
          title="Your albums are only visible to invited members"
        >
          <CircleHelp size={17} />
        </button>
      </div>
    </header>
  );
};
