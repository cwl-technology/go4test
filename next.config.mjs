/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd2qa7a8q0vuocm.cloudfront.net',
      },
    ],
  },
};

export default nextConfig;
