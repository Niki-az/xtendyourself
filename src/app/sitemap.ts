import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { getBlogPosts } from "@/lib/blog";

const staticRoutes = [
  "/",
  "/salon-services",
  "/salon-services/hair-color-services",
  "/salon-services/cancer-patient-hair-services",
  "/salon-services/hair-extension-prices",
  "/salon-services/strand-by-strand-hair-extensions",
  "/salon-services/hair-restore-system",
  "/salon-services/xtend-after-chemo",
  "/a-la-carte-salon-services",
  "/salon-packages",
  "/beauty-gallery",
  "/about",
  "/about/testimonials",
  "/about/beauty-blog",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: new Date(),
    })),
    ...posts.map((post) => ({
      url: `${SITE.url}/${post.slug}`,
      lastModified: new Date(post.date),
    })),
  ];
}
