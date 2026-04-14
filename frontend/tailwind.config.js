/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'candy-pink': '#FF6EB4',
        'sky-blue': '#64C8FF',
        'gold': '#FFD700',
        'deep-gold': '#DAA520',
        'mint': '#7FFFD4',
        'lavender': '#C8A0FF',
        'coral': '#FF8C69',
        'plum-dark': '#3D1A5C',
        'cream': '#FFFDF8',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        lato: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
