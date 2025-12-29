import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f3f9',
          100: '#cce7f3',
          200: '#99cfe7',
          300: '#66b7db',
          400: '#339fcf',
          500: '#2982BA',
          600: '#216895',
          700: '#194e70',
          800: '#10344a',
          900: '#081a25',
        },
        gold: {
          50: '#fff8e6',
          100: '#fff1cc',
          200: '#ffe399',
          300: '#ffd566',
          400: '#ffc733',
          500: '#FFAD00',
          600: '#cc8a00',
          700: '#996800',
          800: '#664500',
          900: '#332300',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
