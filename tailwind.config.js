/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        shimmer: {
          '100%': { transform: 'translateX(250%)' },
        }
      },
      animation: {
        shimmer: 'shimmer 1.5s infinite',
      },
      colors: {
        primary: {
          DEFAULT: '#0066FF', // extracted from logo/docs
          dark: '#0052CC',
        },
        secondary: {
          DEFAULT: '#00D9A3', // extracted from logo
          dark: '#00B386',
        },
        dark: {
          DEFAULT: '#0A0E27',
          lighter: '#151B3D',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
