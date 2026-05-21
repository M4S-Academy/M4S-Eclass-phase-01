/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopack: {
      // Tells Next.js that the 'frontend' folder is your context root
      root: __dirname, 
    },
  },
};

export default nextConfig;