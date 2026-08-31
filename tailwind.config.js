/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07080b",
          900: "#0c0e13",
          800: "#12141b",
          700: "#181b24",
          600: "#20232e",
          500: "#2a2e3a",
        },
        signal: {
          DEFAULT: "#4c7dff",
          soft: "#8aa8ff",
          dim: "#2a3a6b",
        },
        copper: {
          DEFAULT: "#c98a4b",
          soft: "#e0b183",
        },
        mist: {
          DEFAULT: "#eef0f4",
          muted: "#9195a3",
          faint: "#5a5e6b",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(76,125,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(76,125,255,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "42px 42px",
      },
      boxShadow: {
        glow: "0 0 40px rgba(76,125,255,0.25)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 40px -20px rgba(0,0,0,0.6)",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: 0.4, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.4)" },
        },
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        drift: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "84px 84px" },
        },
      },
      animation: {
        pulseDot: "pulseDot 2.4s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s cubic-bezier(0.16,1,0.3,1) both",
        drift: "drift 6s linear infinite",
      },
    },
  },
  plugins: [],
};
