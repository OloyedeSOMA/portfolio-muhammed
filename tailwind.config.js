/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EEEDE8",
        ink: "#0F1E33",
        signal: "#FF4B2B",
        mist: "#D9E0E8",
        muted: "#566272",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "Arial", "sans-serif"],
        sans: ['"Instrument Sans Variable"', "system-ui", "sans-serif"],
      },
      screens: {
        // Tall enough and wide enough for the sticky, stacking project panels.
        stack: { raw: "(min-width: 1024px) and (min-height: 680px)" },
      },
      keyframes: {
        rise: {
          "0%": { transform: "translateY(115%)" },
          "100%": { transform: "translateY(0)" },
        },
        wave: {
          "0%": { fontVariationSettings: '"wght" 200, "wdth" 100' },
          "55%": { fontVariationSettings: '"wght" 800, "wdth" 78' },
          "100%": { fontVariationSettings: '"wght" 500, "wdth" 100' },
        },
        reveal: {
          "0%": { clipPath: "inset(100% 0 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
        settle: {
          "0%": { transform: "scale(1.3)" },
          "100%": { transform: "scale(1)" },
        },
        grow: {
          "0%": { transform: "scaleY(0)" },
          "100%": { transform: "scaleY(1)" },
        },
        enter: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
