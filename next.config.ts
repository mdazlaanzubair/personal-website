import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  allowedDevOrigins: ["192.168.100.112", "*.local"],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
