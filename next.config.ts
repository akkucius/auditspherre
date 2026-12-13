import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The site has moved to auditsphere.in. Send every page to the same path there, permanently.
  async redirects() {
    return [
      // Share images are generated at a path without .png on the new site.
      { source: "/opengraph-image.png", destination: "https://www.auditsphere.in/opengraph-image", permanent: true },
      { source: "/twitter-image.png", destination: "https://www.auditsphere.in/twitter-image", permanent: true },
      {
        source: "/:path*",
        destination: "https://www.auditsphere.in/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
    ];
  },
};

export default nextConfig;
