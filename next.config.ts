import path from "node:path";
import type { NextConfig } from "next";
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  webpack(config) {
    // Remove once Fiber itself uses THREE.Timer.
    config.module.rules.push({
      test: /[\\/]@react-three[\\/]fiber[\\/]dist[\\/].*\.js$/,
      resolve: {
        alias: { "three$": path.resolve("src/lib/fiber-three.ts") },
      },
    });
    return config;
  },
  allowedDevOrigins: process.env.CODEX_PREVIEW_HOST
    ? [process.env.CODEX_PREVIEW_HOST]
    : [],
};
export default config;
