import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/doi-ngay-am-duong",
        destination: "/lunar-solar-conversion",
      },
      {
        source: "/doi-ngay-duong-sang-am",
        destination: "/solar-to-lunar",
      },
      {
        source: "/doi-ngay-am-sang-duong",
        destination: "/lunar-to-solar",
      },
    ];
  },
};

export default nextConfig;
