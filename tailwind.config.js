/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        yanuf: {
          DEFAULT: '#213D4B',
          dark: '#182d38',
          hover: '#192f3a'
        }
      },
      fontFamily: {
        sans: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
