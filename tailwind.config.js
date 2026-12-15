/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: '#172554',
        'royal-deep': '#0F1B3D',
        electric: '#2563EB',
        'electric-soft': '#3B82F6',
        orange: '#F97316',
        'orange-soft': '#FB923C',
        charcoal: '#111827',
        'charcoal-soft': '#1F2937',
        ink: '#0B1020',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
