/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      // Cloudinary
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },

      // Google Drive (public images only)
      {
        protocol: "https",
        hostname: "drive.google.com",
        pathname: "/**",
      },

      // Unsplash
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },

      // Freepik CDN
      {
        protocol: "https",
        hostname: "cdn.freepik.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
