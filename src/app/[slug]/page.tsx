import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import BlogSearch from "@/components/BlogSearch";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { buildMetadata } from "@/lib/seo";
import { blogPostingSchema } from "@/lib/structured-data";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

// Without this, a never-before-seen single-segment URL (a typo or an old
// bookmark) would get served the generic App Shell with a 200 status and
// the homepage's metadata on its first visit — a Partial Prerendering
// fallback behavior — before Next.js finishes resolving it to a real 404
// in the background. 'navigation' makes the first request for an unlisted
// slug wait for the real result (including notFound()) instead of racing
// ahead with a premature 200.
export const ensureStatic = "navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "xTend Yourself" };
  return buildMetadata({
    title: `${post.title} | xTend Yourself Beauty Blog`,
    description: post.excerpt,
    path: `/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getBlogPostBySlug(slug), getBlogPosts()]);
  if (!post) notFound();

  const schema = blogPostingSchema({
    title: post.title,
    description: post.excerpt,
    path: `/${post.slug}`,
    datePublished: new Date(post.date).toISOString(),
    author: post.author,
    image: post.image,
  });

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Beauty Blog", path: "/about/beauty-blog" },
          { name: post.title, path: `/${post.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="grid gap-12 md:grid-cols-[1fr_280px]">
        <article>
          <h1 className="text-2xl font-bold text-ink/80 sm:text-3xl">{post.title}</h1>
          <p className="mt-2 text-sm text-ink/75">
            by {post.author} | {post.date} | Uncategorized
          </p>

          <div className="relative mt-6 h-72 overflow-hidden rounded-md shadow-sm sm:h-96">
            <Image src={post.image} alt={post.title} fill className="object-cover" />
          </div>

          <div className="mt-8 space-y-4 text-ink/80">
            {post.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <Link href="/about/beauty-blog" className="mt-8 inline-block text-sm font-semibold text-orange hover:underline">
            &larr; Back to Beauty Blog
          </Link>
        </article>

        <aside className="space-y-8 text-sm">
          <div>
            <h2 className="mb-3 font-bold text-ink/80 uppercase">Search</h2>
            <BlogSearch posts={posts} />
          </div>

          <div>
            <h2 className="font-bold text-ink/80 uppercase">Recent Posts</h2>
            <ul className="mt-3 space-y-2 text-teal-dark">
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="hover:underline">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-ink/80 uppercase">Archives</h2>
            <ul className="mt-3 space-y-2 text-teal-dark">
              <li>July 2020</li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-ink/80 uppercase">Categories</h2>
            <ul className="mt-3 space-y-2 text-teal-dark">
              <li>Uncategorized</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
