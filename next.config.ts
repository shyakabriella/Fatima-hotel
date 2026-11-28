import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [45, 65, 70, 75, 80],
  },
};

export default nextConfig;
