import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.BASE_PATH || "",
  assetPrefix: process.env.URL || undefined,
  images: {
    domains: ["https://eduvanca.com/", "localhost"], // Add your domain here
    unoptimized: true, // Try this if you're having issues with image optimization
  },
  trailingSlash: true, // Sometimes helps with hosting providers
};

export default nextConfig;
