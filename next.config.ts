import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "files.stripe.com",
      "images-na.ssl-images-amazon.com",
      "m.media-amazon.com",
    ],
  },
  serverExternalPackages: ["@prisma/client"],
};

export default nextConfig;
