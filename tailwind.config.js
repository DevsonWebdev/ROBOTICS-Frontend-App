/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
    "./src/**/*.{html,js}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#F8F9FA",
        secondary: " #334d5c",
        accent: "#006BDF",
        dark: "#20201f",
      },
      fontFamily: {
        orbt: ["Orbitron", "sans-serif"],
        tech: ["Share Tech", "sans-serif"],
      },
    },
  },
  plugins: [],
};
