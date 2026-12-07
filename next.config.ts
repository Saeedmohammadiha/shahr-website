import {
  type NextConfig,
} from "next";

const nextConfig: NextConfig = {
  images: {
    imageSizes: [
      32,
      48,
      64,
      96,
      128,
      256,
      384,
      480,
    ],
  },
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
};

export default nextConfig;
