module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        page: "var(--page-bg)",
        surface: "var(--surface-bg)",
        "surface-muted": "var(--sidebar-bg)",
        content: "var(--text-color)",
        muted: "var(--muted-text-color)",
        outline: "var(--border-color)",
        "theme-link": "var(--link-color)"
      }
    },
  },
  plugins: [],
}