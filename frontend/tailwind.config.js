/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF9F6',
        primary: '#2563EB',
      },
      fontFamily: {
        sans: ['Poppins', 'Noto Sans Khmer', 'system-ui', 'sans-serif'],
        khmer: ['Noto Sans Khmer', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
