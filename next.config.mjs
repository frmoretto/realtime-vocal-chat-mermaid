import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',  // Enable standalone output for Docker
  experimental: {
    optimizePackageImports: ['clsx', 'tailwind-merge']
  },
  // Optimize for production
  reactStrictMode: true,
  // Domain configuration
  async rewrites() {
    return {
      beforeFiles: [
        // Handle root path redirect
        {
          source: '/',
          destination: '/it',
          locale: false,
        },
      ],
    };
  },
};

export default withNextIntl(nextConfig);