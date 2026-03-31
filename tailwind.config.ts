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
          50: "#FDF8EC",
          100: "#FAF0D0",
          200: "#F5E0A0",
          300: "#EFD070",
          400: "#E8C040",
          500: "#D4A843",
          600: "#B8860B",
          700: "#946C09",
          800: "#705107",
          900: "#4C3704",
        },
        charcoal: {
          DEFAULT: "#09090B",
          50: "#18181B",
          100: "#141416",
          200: "#111113",
          300: "#0D0D0F",
          400: "#09090B",
        },
        neutral: {
          350: "#B0B0B8",
          450: "#8A8A96",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "display-md": ["2.5rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-sm": ["1.875rem", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
      },
      boxShadow: {
        "gold-sm": "0 0 16px rgba(212, 168, 67, 0.08)",
        gold: "0 0 30px rgba(212, 168, 67, 0.12)",
        "gold-lg": "0 0 50px rgba(212, 168, 67, 0.15)",
        "gold-glow": "0 0 80px rgba(212, 168, 67, 0.08)",
        "inner-glow": "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #c49a2f 0%, #e8c84a 30%, #ffd700 55%, #e8c84a 80%, #c49a2f 100%)",
        "dark-gradient":
          "linear-gradient(180deg, #09090B 0%, #111113 50%, #09090B 100%)",
        "radial-gold":
          "radial-gradient(ellipse at center, rgba(212,168,67,0.06) 0%, transparent 70%)",
        "radial-gold-subtle":
          "radial-gradient(ellipse at center, rgba(212,168,67,0.03) 0%, transparent 60%)",
      },
      animation: {
        "fade-in": "fadeIn 0.7s ease-out forwards",
        "slide-up": "slideUp 0.7s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
