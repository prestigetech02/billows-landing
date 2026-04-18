/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // SEO optimization
  compress: true,
  poweredByHeader: false,
  // Performance optimizations
  swcMinify: true, // Already enabled by default in Next.js 14
  // Optimize font loading (already enabled by default)
  optimizeFonts: true,
}

module.exports = nextConfig

