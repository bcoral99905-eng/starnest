import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        universe: {
          bg: "#0a0a1a",
          dark: "#050510",
          purple: "#4a1a6b",
          gold: "#ffd700",
          blue: "#4a6fa5",
          pink: "#ff6b9d",
          teal: "#4fd1c5",
        },
        mood: {
          happy: "#ffd700",
          sad: "#4a6fa5",
          tired: "#8b7eb5",
          calm: "#6366f1",
          excited: "#ff6b9d",
        },
      },
      backgroundImage: {
        "gradient-universe": "linear-gradient(to bottom, #0f0f23, #1a1a3a, #0a0a1a)",
        "gradient-galaxy": "radial-gradient(ellipse at center, #2d1b4e 0%, #0a0a1a 70%)",
        "gradient-aurora": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      },
      animation: {
        "twinkle": "twinkle 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "shooting-star": "shooting-star 3s linear infinite",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.3", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(251, 191, 36, 0.5)" },
          "50%": { boxShadow: "0 0 40px rgba(251, 191, 36, 0.8)" },
        },
        "shooting-star": {
          "0%": { transform: "translateX(0) translateY(0)", opacity: "1" },
          "100%": { transform: "translateX(-300px) translateY(300px)", opacity: "0" },
        },
      },
      boxShadow: {
        "glow-gold": "0 0 20px rgba(255, 215, 0, 0.5)",
        "glow-purple": "0 0 20px rgba(139, 92, 246, 0.5)",
        "glow-blue": "0 0 20px rgba(74, 111, 165, 0.5)",
        "glow-pink": "0 0 20px rgba(255, 107, 157, 0.5)",
      },
    },
  },
  plugins: [],
};
export default config;