import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Mirrors the X-Robots-Tag split in next.config.ts: non-production Netlify
// deploys (previews/branch builds) must not be crawled or indexed.
const isProduction = process.env.CONTEXT ? process.env.CONTEXT === "production" : true;

export default function robots(): MetadataRoute.Robots {
  if (!isProduction) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/wp-admin/", "/wp-login.php", "/feed", "/feed/", "/comments/feed"],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
