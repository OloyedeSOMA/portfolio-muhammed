/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        concrete: "#E4E5E1",
        asphalt: "#202427",
        danfo: "#F4B400",
        muted: "#5B6165",
      },
      fontFamily: {
        display: ["Archivo", "Arial Narrow", "sans-serif"],
        serif: ['"Source Serif 4"', "Georgia", "serif"],
      },
      keyframes: {
        rise: {
          "0%": { transform: "translateY(105%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};
