/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          500: '#4f6ef7',
          600: '#3d59e0',
          700: '#3047b8',
        },
      },
    },
  },
  plugins: [],
}
