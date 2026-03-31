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
          50: "#FBF5E4",
          100: "#F5E7BF",
          200: "#EDDA96",
          300: "#E2C86A",
          400: "#D4AF37",
          500: "#C49B2A",
          600: "#A67F1E",
          700: "#836417",
          800: "#604A11",
          900: "#3D2F0B",
        },
        surface: {
          DEFAULT: "#07070A",
          50: "#15151A",
          100: "#111116",
          200: "#0D0D11",
          300: "#0A0A0E",
          400: "#07070A",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
      },
      fontSize: {
        "hero": ["clamp(3rem, 6.5vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.04em" }],
        "heading-1": ["clamp(2.25rem, 4vw, 3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.03em" }],
        "heading-2": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
        "heading-3": ["1.375rem", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.7" }],
        "body": ["0.9375rem", { lineHeight: "1.7" }],
        "caption": ["0.8125rem", { lineHeight: "1.5" }],
        "micro": ["0.6875rem", { lineHeight: "1.4", letterSpacing: "0.06em" }],
      },
      boxShadow: {
        "glow-sm": "0 0 20px -4px rgba(196, 155, 42, 0.12)",
        "glow": "0 0 40px -8px rgba(196, 155, 42, 0.15)",
        "glow-lg": "0 0 80px -12px rgba(196, 155, 42, 0.12)",
        "glow-intense": "0 0 60px 0px rgba(196, 155, 42, 0.2)",
        "elevated": "0 24px 48px -12px rgba(0, 0, 0, 0.5)",
        "elevated-sm": "0 8px 24px -4px rgba(0, 0, 0, 0.4)",
      },
      backgroundImage: {
        "gold-shine":
          "linear-gradient(110deg, #A67F1E 0%, #D4AF37 20%, #F0D060 40%, #FFEAA0 50%, #F0D060 60%, #D4AF37 80%, #A67F1E 100%)",
        "gold-matte":
          "linear-gradient(135deg, #A67F1E 0%, #C49B2A 50%, #A67F1E 100%)",
        "noise":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        "reveal": "reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "reveal-slow": "reveal 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-reveal": "slideReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "pulse-gold": "pulseGold 4s ease-in-out infinite",
      },
      keyframes: {
        reveal: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideReveal: {
          "0%": { opacity: "0", transform: "translateY(40px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        pulseGold: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
