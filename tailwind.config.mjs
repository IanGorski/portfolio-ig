/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './public/**/*.{svg,png,js}'
  ],
  theme: {
    extend: {
      screens: {
        xxs: '300px', // 300px - teléfonos muy pequeños
        xs: '360px',  // 360px - teléfonos comunes
      },
    }
  },
  plugins: []
};

export default config;
