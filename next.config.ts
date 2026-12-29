import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/EnFoePDQoaI/**" },
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/i-epdaWM_iA/**" },
    ],
  },
};
export default nextConfig;
