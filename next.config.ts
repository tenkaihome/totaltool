import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // Google Auth
      }
    ],
  },
  experimental: {
    // serverActions: true, // Enabled by default in Next 14+
  },
  // Next.js 16+ dùng Turbopack mặc định; cần khai báo để không báo lỗi conflict với webpack config
  turbopack: {},
};

export default nextConfig;
