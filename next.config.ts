import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* All images are now served locally from /public */
  async redirects() {
    return [
      {
        source: "/resources/careers",
        destination: "/resources/team",
        permanent: true,
      },
      {
        source: "/resources/news",
        destination: "/news",
        permanent: true,
      },
      {
        source: "/gallery",
        destination: "/events#gallery",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
