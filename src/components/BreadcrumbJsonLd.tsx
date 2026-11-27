import { breadcrumbSchema } from "@/lib/structured-data";

export default function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(items)) }}
    />
  );
}
