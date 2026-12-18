/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: '#2F6F65',
          dark: '#24574F',
          50: '#F0F7F5',
          100: '#DCEDE9',
          200: '#BCDDD6',
          300: '#8FC5BB',
          400: '#5FA89C',
          500: '#2F6F65',
          600: '#24574F',
          700: '#1D4640',
          800: '#173430',
          900: '#122522',
        },
        alabaster: '#F6F8F7',
        mint: '#ECFDF5',
      },
    },
  },
  plugins: [],
};
