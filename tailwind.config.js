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
        primary: "#1a293c",
        ms: {
          blue: {
            DEFAULT: "#0078d4",
            hover: "#106ebe",
          },
        },
        "accent-emerald": "#059669",
        "background-light": "#f6f7f7",
        "background-dark": "#15191d",
        fluent: {
          gray: "#f3f2f1",
          border: "#e5e7eb",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Inter", "Segoe UI", "system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
}
