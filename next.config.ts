import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [new URL("https://softstar.s3.amazonaws.com/items/*")],
  },
};

export default nextConfig;
