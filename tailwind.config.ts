import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        surface: "#0A0A0B",
        edge: "rgb(255 255 255 / 0.12)",
        cream: "#F4F6F8",
        muted: "#A3A8AF",
        accent: { DEFAULT: "#22D3EE", soft: "#67E8F9", dim: "#0E7490" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        hero: ["clamp(2.6rem,7vw,5.2rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        section: ["clamp(1.8rem,3.5vw,2.75rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      },
      boxShadow: {
        glow: "none",
        card: "none",
      },
    },
  },
  plugins: [],
};
export default config;
