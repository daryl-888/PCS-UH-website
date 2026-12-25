/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Bundles only the files each route needs into .next/standalone, which
  // is what the Azure App Service workflow deploys.
  output: "standalone",
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Static 3D asset never changes without a filename change — let
        // browsers/CDN cache it for a year instead of revalidating on
        // every load, cutting repeat-visit requests to the origin.
        source: "/models/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
