import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Without this, a lockfile higher up the filesystem is picked as the root
  turbopack: { root: __dirname },
};

export default nextConfig;
