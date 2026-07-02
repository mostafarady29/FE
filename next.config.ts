import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Proxy /api/* → local backend on localhost:5000/api/*
  async rewrites() {
    const backendUrl = process.env.BACKEND_URL || (process.env.NODE_ENV === "production" ? "https://be-three-blush.vercel.app" : "http://localhost:5000");
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.istockphoto.com",
        port: "",
        pathname: "/**",
      },
      // Add other hostnames as needed
    ],
  },
};

export default nextConfig;
