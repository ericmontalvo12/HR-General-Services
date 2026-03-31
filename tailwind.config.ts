import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#FFF9E6",
          100: "#FFF0BF",
          200: "#FFE699",
          300: "#FFD966",
          400: "#FFCC33",
          500: "#D4A843",
          600: "#B8860B",
          700: "#9A7209",
          800: "#7C5B07",
          900: "#5E4505",
        },
        charcoal: {
          DEFAULT: "#0A0A0A",
          50: "#1A1A1A",
          100: "#151515",
          200: "#111111",
          300: "#0D0D0D",
          400: "#0A0A0A",
          500: "#080808",
          600: "#050505",
          700: "#030303",
          800: "#020202",
          900: "#000000",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #B8860B 0%, #D4A843 25%, #FFD700 50%, #D4A843 75%, #B8860B 100%)",
        "gold-gradient-text":
          "linear-gradient(135deg, #D4A843 0%, #FFD700 50%, #D4A843 100%)",
        "dark-gradient":
          "linear-gradient(180deg, #0A0A0A 0%, #111111 50%, #0A0A0A 100%)",
      },
      boxShadow: {
        gold: "0 0 20px rgba(212, 168, 67, 0.15)",
        "gold-lg": "0 0 40px rgba(212, 168, 67, 0.2)",
        "gold-glow": "0 0 60px rgba(212, 168, 67, 0.1)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        shimmer: "shimmer 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
