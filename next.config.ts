import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // In production the master-plan background and plot media are served from
  // Google Cloud Storage. Add the bucket / CDN host here so next/image can
  // optimise them (mirrors the GCS upload provider on the Strapi side).
  images: {
    remotePatterns: [
      // { protocol: "https", hostname: "storage.googleapis.com" },
    ],
  },
};

export default nextConfig;
