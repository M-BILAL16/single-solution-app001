import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allows phones/laptops on the same Wi-Fi to load dev assets from this Mac.
  allowedDevOrigins: [
    "*.local",
    "192.168.*.*",
    "10.*.*.*",
    "172.16.*.*",
    "*.trycloudflare.com",
    "corn-badge-points-intent.trycloudflare.com",
  ],
};

export default nextConfig;
