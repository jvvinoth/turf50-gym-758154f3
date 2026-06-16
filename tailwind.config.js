/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0FD8C4',
        secondary: '#1A1A2E',
        accent: '#FF6B35',
        background: '#0A0A0A',
        surface: '#141414',
        'surface-light': '#1F1F1F',
        text: '#F1F1EE',
        'text-muted': '#888888',
        border: 'rgba(255, 255, 255, 0.08)',
      },
      fontFamily: {
        display: ['Clash Display', 'sans-serif'],
        body: ['Satoshi', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
      },
      lineHeight: {
        tight: '0.95',
      },
    },
  },
  plugins: [],
}
