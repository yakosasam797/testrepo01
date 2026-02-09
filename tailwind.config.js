/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brutal-white': '#f0f0f0',
        'brutal-black': '#0a0a0a',
        'brutal-red': '#ff4400',
        'brutal-gray': '#e5e5e5',
        'brutal-dark-gray': '#333333',
      },
      fontFamily: {
        'display': ['"Archivo Black"', 'sans-serif'],
        'body': ['"Roboto Mono"', 'monospace'],
      },
      boxShadow: {
        'brutal': '4px 4px 0px 0px #0a0a0a',
        'brutal-lg': '8px 8px 0px 0px #0a0a0a',
        'brutal-sm': '2px 2px 0px 0px #0a0a0a',
        'brutal-white': '4px 4px 0px 0px #f0f0f0',
      },
      borderWidth: {
        '3': '3px',
      }
    },
  },
  plugins: [],
}
