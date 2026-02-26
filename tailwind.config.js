/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'g-red': '#991b1b',      // This is the standard Tailwind red-800 hex
        'g-navy': '#0B3046',
        'g-highlight': '#849FBA',
        'g-base': '#CDE2C9',
        'g-bg': '#F4E9D8',
      },
    },
  },
  plugins: [],
}