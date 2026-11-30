/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        primary: {
          DEFAULT: "#4a7c59",
          dark: "#365c41",
          container: "#d8e8dc",
          fixed: "#c8e8d0",
          "fixed-dim": "#8ecf9e",
          foreground: "#ffffff",
        },
        "on-primary": {
          DEFAULT: "#ffffff",
          container: "#183321",
          fixed: "#002110",
          "fixed-variant": "#2a6038",
        },
        secondary: {
          DEFAULT: "#635e54",
          container: "#eee8de",
          fixed: "#f0e8db",
          "fixed-dim": "#d4ccbf",
          foreground: "#ffffff",
        },
        "on-secondary": {
          DEFAULT: "#ffffff",
          container: "#2e2b25",
          fixed: "#1e1a13",
          "fixed-variant": "#4a4538",
        },
        tertiary: {
          DEFAULT: "#8a6642",
          container: "#f4ebd9",
          fixed: "#f8e0a8",
          "fixed-dim": "#dcc48e",
          foreground: "#ffffff",
        },
        "on-tertiary": {
          DEFAULT: "#ffffff",
          container: "#554020",
          fixed: "#221a05",
          "fixed-variant": "#554020",
        },
        background: "#faf8f5",
        foreground: "#232826",
        surface: {
          DEFAULT: "#faf8f5",
          bright: "#faf8f5",
          dim: "#dbd7cf",
          variant: "#e4e0d8",
          tint: "#4a7c59",
          container: {
            lowest: "#ffffff",
            low: "#f4f0e9",
            DEFAULT: "#eee9e0",
            high: "#e7e1d6",
            highest: "#ded7ca",
          },
        },
        "on-surface": {
          DEFAULT: "#232826",
          variant: "#535d57",
        },
        "inverse-surface": "#2e3230",
        "inverse-on-surface": "#f5f0e8",
        "inverse-primary": "#8ecf9e",
        outline: {
          DEFAULT: "#5f6862",
          variant: "#d2ccc0",
        },
        error: {
          DEFAULT: "#b83230",
          container: "#ffdad8",
        },
        "on-error": {
          DEFAULT: "#ffffff",
          container: "#690005",
        },
        "terra-accent": "#b86b43",
      },
      fontFamily: {
        display: ["Literata", "Georgia", "serif"],
        headline: ["Literata", "Georgia", "serif"],
        body: ["Nunito Sans", "system-ui", "sans-serif"],
        label: ["Nunito Sans", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.75rem",
        lg: "1rem",
        xl: "1.5rem",
        "2xl": "1.75rem",
        "3xl": "2rem",
        full: "9999px",
      },
      boxShadow: {
        xs: "0 1px 3px 0 rgb(46 50 48 / 0.05)",
        terra: "0 4px 20px rgba(74, 124, 89, 0.06)",
        "terra-lg": "0 12px 32px -8px rgba(74, 124, 89, 0.14)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) scale(1)" },
          "50%": { transform: "translateY(-6px) scale(1.015)" },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
