/** @type {import('next').NextConfig} */
import type { NextConfig } from "next";
import type { Configuration } from "webpack";
import pkg from "webpack";

const { NormalModuleReplacementPlugin } = pkg;

const nextConfig: NextConfig = {
  reactStrictMode: false,
  env: {
    NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION,
  },
  webpack(config: Configuration, { isServer }: { isServer: boolean }) {
    // Add SVG loader
    config.module?.rules?.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    // Handle fallbacks for client-side
    if (!isServer) {
      config.resolve = {
        ...config.resolve,
        fallback: {
          ...(config.resolve?.fallback || {}),
          fs: false,
          dns: false,
          net: false,
        },
      };
    }

    // Fix hexoid import issue
    config.plugins?.push(
      new NormalModuleReplacementPlugin(/^hexoid$/, (resource) => {
        resource.request = resource.request.replace(/^hexoid$/, "hexoid/dist/index.js");
      }),
    );

    config.cache = false;

    return config;
  },
};

export default nextConfig;
