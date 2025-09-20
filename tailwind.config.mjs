/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './public/**/*.{svg,png,js}',
  ],
  theme: {
    extend: {
      screens: {
        xxs: '300px',
        xs: '360px',
      },
    },
  },
  plugins: [],
};

export default config;
