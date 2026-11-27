import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { getBlogPosts } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Beauty Blog | Hair Care & Extension Tips | xTend Yourself",
  description:
    "Hair color, extension care, and curly hair tips from xTend Yourself Hair Salon — read the latest posts from Niki Z.",
  path: "/about/beauty-blog",
});

export default async function BeautyBlogPage() {
  const blogPosts = await getBlogPosts();
  const featured = blogPosts[0];

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Beauty Blog", path: "/about/beauty-blog" }]} />
      <PageHeader title="Beauty Blog" />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <Link
          href={`/${featured.slug}`}
          aria-label={`Read: ${featured.title}`}
          className="group relative block h-[320px] overflow-hidden rounded-md shadow-lg"
        >
          <Image
            src={featured.image}
            alt={featured.title}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 px-6 text-center text-white transition-colors duration-300 group-hover:bg-black/45">
            <h2 className="max-w-2xl text-2xl font-bold sm:text-3xl">{featured.title}</h2>
            <p className="mt-3 max-w-xl text-white/90">{featured.excerpt}</p>
            <span className="mt-5">
              <Button href={`/${featured.slug}`} variant="outline" aria-label={`Read: ${featured.title}`}>
                Read More
              </Button>
            </span>
          </div>
        </Link>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group overflow-hidden rounded-md border border-ink/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Link href={`/${post.slug}`} className="block overflow-hidden">
                <div className="relative h-40">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
              </Link>
              <div className="p-5">
                <h3 className="text-lg font-bold text-ink/80">
                  <Link href={`/${post.slug}`} className="transition-colors hover:text-teal-dark">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-ink/70">{post.excerpt}</p>
                <Link
                  href={`/${post.slug}`}
                  aria-label={`Read: ${post.title}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange transition hover:gap-2 hover:text-coral"
                >
                  Read More
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
