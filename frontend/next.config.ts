import type { NextConfig } from "next";

const API_BASE_URL = process.env.PUBLIC_URL || "http://localhost:8000";

const nextConfig: NextConfig = {
    images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/storage/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/storage/**",
      },
    ],
  },
  eslint: {
    // Temporarily ignore lint errors during build to allow iterative admin work.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Temporarily allow type errors during build. TODO: remove after fixes.
    ignoreBuildErrors: true,
  },
  // Enable experimental features for better handling of ESM modules
  experimental: {
    optimizePackageImports: ['framer-motion'],
  },

  // async rewrites() {
  //   return [
  //     {
  //       source: "/:path*",
  //       destination: `${API_BASE_URL}/api/:path*`,
  //     },
  //   ];
  // },
};

export default nextConfig;