import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#5eead4",
        dark: "#0a0a0a",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
        mono: ["var(--font-mono)", "Menlo", "monospace"],
      },
      animation: {
        "mesh-1": "mesh-float-1 25s ease-in-out infinite",
        "mesh-2": "mesh-float-2 20s ease-in-out infinite",
        "mesh-3": "mesh-float-3 22s ease-in-out infinite",
        grain: "grain-breathe 8s ease-in-out infinite",
      },
      keyframes: {
        "mesh-float-1": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "33%": { transform: "translate(30px, -30px)" },
          "66%": { transform: "translate(-20px, 20px)" },
        },
        "mesh-float-2": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "33%": { transform: "translate(-30px, 20px)" },
          "66%": { transform: "translate(25px, -15px)" },
        },
        "mesh-float-3": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "33%": { transform: "translate(20px, 25px)" },
          "66%": { transform: "translate(-15px, -20px)" },
        },
        "grain-breathe": {
          "0%, 100%": { opacity: "0.03" },
          "50%": { opacity: "0.06" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
