/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "mainColor": '#806B2F',
        "mainColorHover": '#6c5a27',

      }
    },
  },
  plugins: [],
}
