/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // Fuerza a Turbopack a usar esta carpeta como raíz del workspace
    root: __dirname,
  },
};

module.exports = nextConfig;
