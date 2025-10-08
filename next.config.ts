// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "upload.wikimedia.org",
      "www.ikonka.eu",
      "via.placeholder.com",
      "picsum.photos",
    ], // add any external hostnames here
  },
};

export default nextConfig;
