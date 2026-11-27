"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

export default function BlogSearch({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return posts.filter(
      (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
    );
  }, [query, posts]);

  return (
    <div>
      <form className="flex" onSubmit={(e) => e.preventDefault()}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          aria-label="Search the blog"
          className="w-full rounded-l border border-ink/15 px-3 py-2 text-sm outline-none focus:border-teal-dark"
        />
        <button
          type="submit"
          aria-label="Search"
          className="rounded-r bg-teal-dark px-4 text-white transition hover:bg-teal"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </form>

      {query.trim() && (
        <ul className="mt-3 space-y-2 border-t border-ink/10 pt-3 text-teal-dark">
          {results.length === 0 ? (
            <li className="text-ink/75">No posts found.</li>
          ) : (
            results.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="hover:underline">
                  {p.title}
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
