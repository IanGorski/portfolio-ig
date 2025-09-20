import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Fuerza a Turbopack a usar esta carpeta como raíz del workspace
    root: __dirname,
  },
};

export default nextConfig;
