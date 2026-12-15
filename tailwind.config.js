module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        heading: ["var(--font-sora)", "sans-serif"],
      },
      colors: {
        background: {
          DEFAULT: "rgb(var(--bg-primary) / <alpha-value>)",
          secondary: "rgb(var(--bg-secondary) / <alpha-value>)",
        },
        surface: {
          card: "rgb(var(--surface-card) / <alpha-value>)",
          elevated: "rgb(var(--surface-elevated) / <alpha-value>)",
          hover: "rgb(var(--surface-hover) / <alpha-value>)",
        },
        text: {
          primary: "rgb(var(--text-primary) / <alpha-value>)",
          secondary: "rgb(var(--text-secondary) / <alpha-value>)",
          muted: "rgb(var(--text-muted) / <alpha-value>)",
        },
        brand: {
          gold: "rgb(var(--brand-gold) / <alpha-value>)",
          orange: "rgb(var(--brand-orange) / <alpha-value>)",
          red: "rgb(var(--brand-red) / <alpha-value>)",
          pink: "rgb(var(--brand-pink) / <alpha-value>)",
          contrast: "rgb(var(--brand-contrast) / <alpha-value>)",
        },
        border: {
          DEFAULT: "rgb(var(--border-color) / <alpha-value>)",
          subtle: "rgb(var(--border-subtle) / <alpha-value>)",
          glow: "rgb(var(--brand-gold) / 0.35)",
        },
        live: "rgb(var(--live-color) / <alpha-value>)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, var(--grad-start) 0%, var(--grad-mid) 52%, var(--grad-end) 100%)",
        "brand-gradient-h": "linear-gradient(90deg, var(--grad-start) 0%, var(--grad-mid) 52%, var(--grad-end) 100%)",
        "card-gradient": "linear-gradient(180deg, rgb(var(--surface-elevated) / 0.85) 0%, rgb(var(--surface-card) / 0.96) 100%)",
      },
      boxShadow: {
        "glow-sm": "0 4px 16px -4px rgb(var(--brand-gold) / 0.22)",
        "glow-md": "0 8px 26px -6px rgb(var(--brand-gold) / 0.28)",
        "glow-gold": "0 4px 20px -4px rgb(var(--brand-gold) / 0.24)",
        live: "0 0 10px rgb(var(--live-color) / 0.45)",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: 0.85, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.04)" },
        },
        fadeIn: {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        slideLeft: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        scaleUp: {
          "0%": { opacity: 0, transform: "scale(0.96)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 2.5s ease-in-out infinite",
        fadeIn: "fadeIn 0.25s ease-out forwards",
        slideLeft: "slideLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        scaleUp: "scaleUp 0.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};
