/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#080E1A',
        card: '#121B2E',
        primary: '#4F46E5',
        cyan: '#06B6D4',
        neutral: '#FAFAFA',
      },
    },
  },
  plugins: [],
}
