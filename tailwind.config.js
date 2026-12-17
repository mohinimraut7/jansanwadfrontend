/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // CorporatorHome page
      colors: {
        civic: {
          deep: "#00565A", teal: "#006B6B", bright: "#138A8A", active: "#27A9A9",
          aqua: "#A6F0F2", mist: "#E3F6FA", ink: "#0B3B42", sun: "#FFD60A", gold: "#EDB900",
        },
      },
      fontFamily: { civic: ["'Noto Sans'", "'Noto Sans Devanagari'", "Mukta", "sans-serif"] },
      boxShadow: { civic: "0 .35rem 1.1rem rgba(0,107,107,.14)" },
    },
  },
  plugins: [],
};
