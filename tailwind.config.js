/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1a293c",
          soft: "#243a52",
          muted: "#334e68",
        },
        brand: {
          green: "#047857",
          "green-hover": "#065f46",
          "green-soft": "#ecfdf5",
        },
        ms: {
          blue: {
            DEFAULT: "#0078d4",
            hover: "#106ebe",
          },
        },
        "accent-emerald": "#059669",
        "background-light": "#f5f7fa",
        "background-dark": "#15191d",
        fluent: {
          gray: "#f3f2f1",
          border: "#dbe3ea",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,24,40,0.04), 0 4px 16px rgba(16,24,40,0.04)",
        card: "0 1px 3px rgba(16,24,40,0.06), 0 8px 24px rgba(16,24,40,0.04)",
      },
      borderRadius: {
        DEFAULT: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
}
