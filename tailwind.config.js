/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        green: {
          deep: '#1a3d2b',
          mid: '#2d6a4f',
          bright: '#40916c',
          accent: '#52b788',
          light: '#74c69d',
          pale: '#d8f3dc',
        },
        ink: {
          DEFAULT: '#0f0f0e',
          soft: '#2a2a28',
          muted: '#6b6b68',
          faint: '#9e9e9b',
        },
        stone: '#eeede9',
        mist: '#e4e3de',
        'off-white': '#f7f7f5',
        border: '#e0dfd9',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
