/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    'node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // "mainColor": '#806B2F',
        "fieldDrab-50": '#f0e9d6',
        "fieldDrab-100": '#e1d4ad',
        "fieldDrab-200": '#d2be84',
        "fieldDrab-300": '#c3a85c',
        "fieldDrab-400": '#a98d3e',
        "fieldDrab-500": '#806B2F',
        "fieldDrab-600": '#6b5927',
        "fieldDrab-700": '#55471f',
        "fieldDrab-800": '#403618',
        "fieldDrab-900": '#2b2410',
        "mainColorHover": '#6c5a27',
        
      }
    },
  },
}
