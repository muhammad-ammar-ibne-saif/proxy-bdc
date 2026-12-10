import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B1B1B",
        cream: "#F5F2ED",
        paper: "#FBFAF7",
        orange: { DEFAULT: "#F26F21", deep: "#B9460B", soft: "#FBD9C3" },
        stone: "#625D56",
        line: "#E0DBD1",
      },
      fontFamily: {
        display: ['"Sora Variable"', "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.035em",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "100%": { transform: "scale(2.6)", opacity: "0" },
        },
        wordUp: {
          from: { transform: "translateY(110%)" },
          to: { transform: "translateY(0)" },
        },
        dotPop: {
          from: { transform: "scale(0)" },
          to: { transform: "scale(1)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseRing: "pulseRing 1.8s ease-out infinite",
        wordUp: "wordUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) both",
        dotPop: "dotPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both",
        fadeIn: "fadeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
