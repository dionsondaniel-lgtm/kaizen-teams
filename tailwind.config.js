/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        teams: {
          brand: '#464775',
          brandDark: '#383966',
          bg: '#f3f2f1',
          sidebar: '#ebebeb',
          sidebarDark: '#33344a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}