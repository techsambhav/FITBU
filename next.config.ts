import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root so Turbopack doesn't climb to the home directory
  // (a stray ~/package-lock.json was making it scan everything and hang).
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
