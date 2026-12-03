/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cricket: {
          pitch: '#1b4d3e',
          turf: '#105634',
          gold: '#f59e0b',
          leather: '#b91c1c',
          navy: '#0b132b',
          stadium: '#1c2541',
          accent: '#06d6a0'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
