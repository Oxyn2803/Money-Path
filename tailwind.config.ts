import { type Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // ── Background Colors ────────────────────────────────────────────────
        background: "#0A0A0A",
        surface: "#111111",
        elevated: "#1A1A1A",
        glass: "rgba(255,255,255,0.05)",

        // ── Primary Brand Green ─────────────────────────────────────────────
        primary: {
          DEFAULT: "#00C853",
          foreground: "#0A0A0A",
          hover: "#00A845",
          light: "#69F0AE",
          soft: "rgba(0,200,83,0.10)",
          border: "rgba(0,200,83,0.25)",
        },

        // ── Text Colors ───────────────────────────────────────────────────────
        text: "#FFFFFF",
        "text-secondary": "rgba(255,255,255,0.70)",
        "text-muted": "rgba(255,255,255,0.45)",
        "text-faint": "rgba(255,255,255,0.25)",

        // ── Border Colors ────────────────────────────────────────────────────
        border: "rgba(255,255,255,0.08)",
        "border-strong": "rgba(255,255,255,0.15)",
        "border-primary": "rgba(0,200,83,0.30)",

        // ── Semantic Finance Colors ────────────────────────────────────────
        income: "#00E676",
        expense: "#FF5252",
        success: "#00E676",
        "success-strong": "#00C853",
        "success-soft": "rgba(0,230,118,0.12)",
        danger: "#FF5252",
        "danger-strong": "#D32F2F",
        "danger-soft": "rgba(255,82,82,0.12)",
        warning: "#FFB74D",
        "warning-strong": "#F59E0B",
        "warning-soft": "rgba(255,183,77,0.12)",
        info: "#40C4FF",
        "info-strong": "#0288D1",
        "info-soft": "rgba(64,196,255,0.12)",

        // ── Additional Semantic Colors ───────────────────────────────────────
        debt: "#FFB74D",
        investment: "#40C4FF",
        equity: "#FFFFFF",

        // ── Accent Colors (Copper/Gold for highlights) ───────────────────────
        accent: {
          50: "#FFF8E1",
          100: "#FFECB3",
          200: "#FFE082",
          300: "#FFD54F",
          400: "#FFCA28",
          500: "#FFB74D",
          600: "#FFA000",
          700: "#FF8F00",
          800: "#FF6F00",
          900: "#FF5722",
          DEFAULT: "#FFB74D",
        },

        // ── Primary Variants ────────────────────────────────────────────────
        "primary-50": "rgba(0,200,83,0.05)",
        "primary-100": "rgba(0,200,83,0.12)",
        "primary-200": "rgba(0,200,83,0.20)",
        "primary-300": "rgba(0,200,83,0.28)",
        "primary-400": "rgba(0,200,83,0.36)",
        "primary-500": "#00C853",
        "primary-600": "#00A845",
        "primary-700": "#00A845",
        "primary-800": "#00C853",
        "primary-900": "#0A0A0A",
        "primary-950": "#0A0A0A",

        // ── Additional Token Aliases ───────────────────────────────────────
        "faint": "rgba(255,255,255,0.45)",

        // ── Light Mode Variants ────────────────────────────────────────────
        // These are overridden via data-theme="light" in globals.css
      },

      // ── Box Shadows ────────────────────────────────────────────────────────
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.35)",
        card: "0 4px 16px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.35)",
        elevated: "0 12px 32px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.45)",
        glow: "0 0 24px rgba(0,200,83,0.18)",
        "glow-lg": "0 0 40px rgba(0,200,83,0.25)",
      },

      // ── Border Radius ─────────────────────────────────────────────────────
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "14px",
        xl: "18px",
        "2xl": "24px",
        full: "9999px",
      },

      // ── Widths ────────────────────────────────────────────────────────────
      borderWidth: {
        DEFAULT: "1px",
        strong: "2px",
      },

      // ── Transitions ───────────────────────────────────────────────────────
      transitionDuration: {
        fast: "120ms",
        base: "200ms",
        slow: "320ms",
      },

      // ── Z-Index Scale ────────────────────────────────────────────────────
      zIndex: {
        dropdown: "100",
        sticky: "200",
        modal: "300",
        popover: "400",
        toast: "500",
        tooltip: "600",
      },

      // ── Typography ───────────────────────────────────────────────────────
      fontFamily: {
        display: ["var(--font-plus-jakarta-sans)", "ui-sans-serif", "sans-serif"],
        body: ["var(--font-inter)", "ui-sans-serif", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },

      // ── Spacing (4px scale) ───────────────────────────────────────────────
      spacing: {
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "8": "32px",
        "10": "40px",
        "12": "48px",
        "16": "64px",
        "20": "80px",
        "24": "96px",
      },

      // ── Font Sizes ───────────────────────────────────────────────────────
      fontSize: {
        h1: ["clamp(2.5rem, 5vw, 3.5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        h2: ["clamp(1.75rem, 3vw, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        h3: ["1.25rem", { lineHeight: "1.3" }],
        body: ["1rem", { lineHeight: "1.6" }],
        "body-sm": ["0.875rem", { lineHeight: "1.55" }],
        label: ["0.75rem", { lineHeight: "1.0", textTransform: "uppercase", letterSpacing: "0.05em" }],
        money: ["1rem", { fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace", fontVariantNumeric: "tabular-nums", fontWeight: "500", lineHeight: "1.5" }],
      },

      // ── Container ──────────────────────────────────────────────────────────
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          md: "2rem",
          lg: "3rem",
          xl: "4rem",
        },
        maxWidth: "1280px",
      },
    },
  },
  plugins: [],
} satisfies Config;