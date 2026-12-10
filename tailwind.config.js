export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    screens: {
      phone: "480px",
      tablet: "768px",
      split: "920px",
      laptop: "1120px",
      desktop: "1500px",
    },
    extend: {
      colors: {
        page: "var(--page)",
        surface: "var(--surface)",
        soft: "var(--surface-soft)",
        ink: "var(--text)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: "var(--accent)",
        "accent-ink": "var(--accent-ink)",
        "accent-soft": "var(--accent-soft)",
        "danger-ink": "var(--danger-ink)",
        "success-ink": "var(--success-ink)",
      },
      fontFamily: {
        heading: ["Manrope", "sans-serif"],
        body: ['"DM Sans"', "sans-serif"],
      },
      boxShadow: {
        card: "var(--shadow)",
      },
      keyframes: {
        pageEnter: { from: { opacity: "0", transform: "translateY(5px)" } },
        cardEnter: { from: { opacity: "0", transform: "translateY(9px)" } },
        toastEnter: { from: { opacity: "0", transform: "translateY(8px)" } },
        contentArrive: { from: { opacity: "0", transform: "translateY(10px)" } },
        photoArrive: { from: { opacity: "0" } },
        photoFloat: { from: { translate: "0 0" }, to: { translate: "0 -7px" } },
        livePulse: { "50%": { opacity: "0.35" } },
      },
      animation: {
        "page-enter": "pageEnter .35s ease-out both",
        "card-enter": "cardEnter .4s ease-out both",
        "toast-enter": "toastEnter .2s ease-out",
        "content-arrive": "contentArrive .55s both",
        "photo-arrive": "photoArrive .75s both, photoFloat 7s ease-in-out 1s infinite alternate",
        "live-pulse": "livePulse 1.4s infinite",
      },
    },
  },
  plugins: [],
};
