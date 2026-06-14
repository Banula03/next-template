import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: [
      "img-src 'self' data: blob:;",
      "font-src 'self' data:;",
      "connect-src 'self';",
      "frame-ancestors 'none';",
      "base-uri 'self';",
      "form-action 'self';",
      "object-src 'none';",
    ].join(" "),
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  logging: {
    fetches: {
      fullUrl: process.env.NODE_ENV !== "production",
    },
  },
};

export default nextConfig;
