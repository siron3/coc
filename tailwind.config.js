/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cthulhu: {
          dark: '#1a1208',
          brown: '#3d2b1f',
          gold: '#c8a84b',
          parchment: '#f5e6c8',
          cream: '#fdf6e3',
          red: '#8b1a1a',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
      }
    },
  },
  plugins: [],
}
