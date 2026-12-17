import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "text-primary": "rgb(var(--text-primary) / <alpha-value>)",
        "text-secondary": "rgb(var(--text-secondary) / <alpha-value>)",
        "glass-border": "rgb(var(--glass-border) / <alpha-value>)",
        primary: {
          DEFAULT: "#7866FF",
          50: "#F1EFFF",
          100: "#E4E0FF",
          200: "#CBC4FF",
          300: "#A99AFF",
          400: "#8B7BFF",
          500: "#7866FF",
          600: "#6250E8",
          700: "#503DC4",
          800: "#4232A0",
          900: "#372B80",
        },
        violetsoft: "#A99AFF",
        bluebrand: "#5B9CFF",
        cyanbrand: "#54D6E8",
        success: "#3ECF8E",
        warning: "#FFB259",
        danger: "#FF6B81",
        info: "#5B9CFF",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        persian: ["var(--font-vazirmatn)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(23, 24, 43, 0.08)",
        "glass-lg": "0 16px 48px rgba(23, 24, 43, 0.12)",
        "glass-dark": "0 8px 32px rgba(0, 0, 0, 0.32)",
        "glow-primary": "0 8px 32px rgba(120, 102, 255, 0.35)",
        "glow-blue": "0 8px 32px rgba(91, 156, 255, 0.30)",
        float: "0 24px 64px -16px rgba(23, 24, 43, 0.18)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-down": {
          from: { opacity: "0", transform: "translateY(-8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        "toast-in": {
          from: { opacity: "0", transform: "translateY(-16px) scale(0.96)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out both",
        "slide-up": "slide-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
        "slide-down": "slide-down 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
        "scale-in": "scale-in 0.25s cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 1.6s linear infinite",
        "toast-in": "toast-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #7866FF 0%, #5B9CFF 100%)",
        "gradient-cyan":
          "linear-gradient(135deg, #54D6E8 0%, #5B9CFF 100%)",
        "gradient-violet":
          "linear-gradient(135deg, #A99AFF 0%, #7866FF 100%)",
        "gradient-sunset":
          "linear-gradient(135deg, #FF8A9B 0%, #A99AFF 100%)",
        "gradient-mint": "linear-gradient(135deg, #3ECF8E 0%, #54D6E8 100%)",
      },
      // Allow any integer percentage in opacity modifiers (bg-primary/12, …)
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, i) => [String(i), `${i}%`])
      ),
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
