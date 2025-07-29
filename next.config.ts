import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export', // 🔑 Static export for Hostinger deployment
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true, // ⚠️ Required for static export when using <Image>
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
