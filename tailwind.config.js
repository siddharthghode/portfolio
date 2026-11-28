/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-canvas": "#FFFFFF",
        "surface-card": "#FFFFFF",
        "surface-subtle": "#F8F8FC",
        "surface-container": "#F0EDF9",
        "text-primary": "#171717",
        "text-muted": "#737373",
        primary: "#5b3bbe",
        "primary-container": "#7456d8",
        "accent-hover": "#6243C7",
        "accent-tint": "#F1EDFC",
        "on-primary": "#ffffff",
        "border-subtle": "#EAEAEA",
        "border-strong": "#D4D4D8",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0, 0, 0, 0.04)",
      },
    },
  },
  plugins: [],
};
