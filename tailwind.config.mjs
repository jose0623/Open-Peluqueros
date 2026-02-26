/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        primary: "#f4b102",
        secondary: "#ededed",
        text: "#302f2d",
      },
      fontFamily: {
        serif: ['"Test Tiempos Headline"', "serif"],
        sans: ['"Nunito Sans"', "sans-serif"],
      },
      keyframes: {
        pulse2: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
        },
      },
      animation: {
        pulse2: "pulse2 2s infinite",
      },
    },
  },
  plugins: [],
};
