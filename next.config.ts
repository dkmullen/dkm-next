import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'img.youtube.com' }],
  },
  async redirects() {
    return [
      // Keep the old hand-written .html links working.
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/writing/index.html', destination: '/writing', permanent: true },
      { source: '/writing/rss.xml', destination: '/rss.xml', permanent: true },
      { source: '/:path*.html', destination: '/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
