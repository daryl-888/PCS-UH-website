import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#030604",
        graphite: "#07110C",
        panel: "rgba(8, 20, 14, 0.72)",
        panelHigh: "rgba(13, 32, 22, 0.68)",
        gpu: "#10B981",
        matrix: "#22C55E",
        mint: "#6EE7B7",
        cyanStream: "#06B6D4",
        holo: "#14F1D9",
        uhred: "#C8102E",
        textPrimary: "#E7FFF2",
        textSecondary: "#A7CDB8",
        textMuted: "#6B8F7A",
        line: "rgba(110, 231, 183, 0.16)",
        lineActive: "rgba(16, 185, 129, 0.55)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
        hero: ["var(--font-hero)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        site: "1440px",
      },
      boxShadow: {
        glow: "0 0 24px rgba(16, 185, 129, 0.22), 0 0 64px rgba(16, 185, 129, 0.08)",
        glowStrong:
          "0 0 32px rgba(16, 185, 129, 0.38), 0 0 96px rgba(20, 241, 217, 0.12)",
        insetLine: "inset 0 1px 0 rgba(110, 231, 183, 0.12)",
      },
      backgroundImage: {
        "node-grid":
          "linear-gradient(rgba(110,231,183,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(110,231,183,0.055) 1px, transparent 1px)",
        "hero-radial":
          "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(16,185,129,0.14), transparent 60%)",
      },
      animation: {
        "pulse-dot": "pulseDot 2.2s ease-in-out infinite",
        "grid-pan": "gridPan 24s linear infinite",
        marquee: "marquee 32s linear infinite",
        "marquee-y": "marqueeY 22s linear infinite",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(16,185,129,0.5)" },
          "50%": { opacity: "0.55", boxShadow: "0 0 0 5px rgba(16,185,129,0)" },
        },
        gridPan: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "48px 48px" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeY: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
