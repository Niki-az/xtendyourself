import type { Metadata } from "next";
import { SITE } from "./site";

/**
 * Builds a complete per-page Metadata object (title, description, canonical,
 * OpenGraph, Twitter) from a few short fields, so every page gets consistent
 * SEO tags without repeating the same boilerplate.
 */
export function buildMetadata({
  title,
  description,
  path,
  image = "/images/AVCalla-Lisa-4.jpg",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      images: [{ url: image, width: 1200, height: 800 }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
