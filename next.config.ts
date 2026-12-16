import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Disable automatic scroll restoration so we can control it manually
    scrollRestoration: true,
  },
};

export default nextConfig;
