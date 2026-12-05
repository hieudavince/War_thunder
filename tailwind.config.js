/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bunker: '#101510',
        panel: '#1B211B',
        'panel-2': '#232B23',
        line: '#2F382F',
        olive: '#65734D',
        brass: '#C3A66B',
        paper: '#E5E7DF',
        'paper-dim': '#A5AA9A',
        danger: '#A94438',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['Barlow', 'system-ui', 'sans-serif'],
      },
      borderRadius: { DEFAULT: '2px', md: '3px', lg: '4px' },
    },
  },
  plugins: [],
};
