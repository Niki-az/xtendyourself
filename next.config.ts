import type { NextConfig } from "next";

// Netlify sets CONTEXT to "production" | "deploy-preview" | "branch-deploy".
// Anything that isn't a production build gets noindex'd (preview/branch URLs
// on *.netlify.app); the real production domain stays indexable.
const isProduction = process.env.CONTEXT ? process.env.CONTEXT === "production" : true;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      // Long-cache immutable static assets (hashed build output + public images).
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      // Non-production deploys (Netlify previews/branch deploys) must not be indexed.
      ...(isProduction
        ? []
        : [
            {
              source: "/:path*",
              headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ]),
    ];
  },
  async redirects() {
    return [
      // Old WordPress feed URLs have no Next.js equivalent — send to home
      // rather than 404/soft-404.
      { source: "/feed", destination: "/", permanent: true },
      { source: "/feed/:path*", destination: "/", permanent: true },
      { source: "/comments/feed", destination: "/", permanent: true },
      // Standard WP admin/login paths shouldn't resolve on this site at all;
      // send them home instead of leaving a 404 for crawlers to index.
      { source: "/wp-admin/:path*", destination: "/", permanent: true },
      { source: "/wp-login.php", destination: "/", permanent: true },
      // The blog post slug used to say "gilbert-az" (the business is in Cave
      // Creek). Redirect the old URL so any existing links/search results
      // still resolve instead of 404ing.
      {
        source: "/the-environmentally-responsible-hair-salon-in-gilbert-az",
        destination: "/the-environmentally-responsible-hair-salon-in-cave-creek-az",
        permanent: true,
      },
      // This 2020 post (and its Ironwood Cancer Research Center reference) was
      // removed per client request. Send any old links/search results to the
      // blog listing instead of 404ing.
      {
        source: "/xtending-ourselves-for-a-good-cause",
        destination: "/about/beauty-blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
