import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.reisenaktuell.com" },
      { protocol: "https", hostname: "burgenstockresort.com" },
      { protocol: "https", hostname: "static.wixstatic.com" },
      { protocol: "https", hostname: "media.myswitzerland.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "jku4tlmhuftdeonz.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "images.squarespace-cdn.com" },
      { protocol: "https", hostname: "villa-honegg.ch" },
    ],
  },
};

export default nextConfig;
