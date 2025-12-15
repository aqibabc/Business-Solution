/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ff6838',
        'primary-dark': '#e55626',
        secondary: '#1a2332',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'serif'],
      },
    },
  },
  plugins: [],
}
