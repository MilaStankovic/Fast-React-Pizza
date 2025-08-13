/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./index.html",
  ],
  theme: {
    fontFamily: {
      sans: "Roboto Mono, monospace"
    },
    extend: {
      fontSize: {
        huge: ['80rem', { lineHeight: "1" }],
      },
      height: {
        screen: "100dvh"
      }
    },
  },
  plugins: [],
}

