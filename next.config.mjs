/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Posters and cast photos come from TVMaze's image CDN.
    remotePatterns: [{ protocol: 'https', hostname: 'static.tvmaze.com' }],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
