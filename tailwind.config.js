/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'black-luxury': '#0D0C0B',
        'black-soft': '#1A1714',
        'black-card': '#24201B',
        'white-luxury': '#FAF6EF',
        'white-muted': '#C8BFAF',
        champagne: '#D6B779',
        'champagne-soft': '#E7D4A5',
        beige: '#EDE3D4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
