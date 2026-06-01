/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6B8E7B',
          light: '#8BAA99',
          dark: '#4C6A5A'
        },
        secondary: {
          DEFAULT: '#F7F4F0',
          dark: '#EAE4DC'
        },
        accent: {
          DEFAULT: '#C2A878',
          light: '#D4C09A'
        },
        charcoal: {
          DEFAULT: '#2D3732',
          light: '#4A5851'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(107, 142, 123, 0.15)',
        'glass-hover': '0 12px 40px 0 rgba(107, 142, 123, 0.25)',
      }
    },
  },
  plugins: [],
}
