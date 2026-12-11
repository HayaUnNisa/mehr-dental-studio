/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F6F1E9',
        bone: '#EDE5D8',
        ink: '#1E2A2B',
        teal: { DEFAULT: '#1F5552', deep: '#163E3C', soft: '#D7E4E0' },
        clay: { DEFAULT: '#C0714F', soft: '#F0D9CB' },
        muted: '#5E6866',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
    },
  },
  plugins: [],
}
