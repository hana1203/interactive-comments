import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    // Disable Lightning CSS to avoid platform binary resolution issues on Vercel
    optimizeCss: false,
  },
};

export default nextConfig;
