/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Ganti 'Bebas Neue' dan 'Inter' dengan font pilihan Anda
        heading: ['"Bebas Neue"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        'kizaru-yellow': '#f4e60b',
      }
    },
  },
  plugins: []
}