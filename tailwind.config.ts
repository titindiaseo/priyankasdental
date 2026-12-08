import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        aqua: {
          50: "#effbfa", 100: "#d8f4f1", 200: "#b2e9e3", 300: "#82d7cf", 400: "#50bdb4",
          500: "#32a39b", 600: "#25837d", 700: "#226a66", 800: "#205553", 900: "#1d4746",
        },
        mist: { 50: "#f3f9fd", 100: "#e6f2fa", 200: "#cfe6f5", 300: "#a9d2ec" },
        ivory: { 50: "#fdfbf7", 100: "#faf6ee", 200: "#f3ecdd" },
        gold: { 200: "#efe0bd", 300: "#e3c991", 400: "#d2b067", 500: "#b8934a", 600: "#977538", 700: "#765a2c" },
        ink: { DEFAULT: "#1c3837", soft: "#4a6463", muted: "#6f8786" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(29, 71, 70, 0.18)",
        glow: "0 18px 50px -18px rgba(50, 163, 155, 0.45)",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
      },
      animation: { float: "float 7s ease-in-out infinite" },
    },
  },
  plugins: [],
} satisfies Config;
