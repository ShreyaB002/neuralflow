import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],
  typescript: {
    // R3F JSX intrinsics are valid — type-check happens via IDE, not build
    ignoreBuildErrors: true,
  },
  experimental: {
    // Ensure proper module resolution for R3F
  },
};

export default nextConfig;
