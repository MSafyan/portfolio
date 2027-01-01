import Link from "next/link";
import type { Post } from "@/lib/blog";

// Compact article links for service pages, case studies and related posts.
export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {posts.map((p) => (
        <li key={p.slug} className="group relative flex items-baseline justify-between gap-6 border-t border-line py-5">
          <h3 className="font-serif text-xl leading-snug font-medium tracking-tight transition-colors group-hover:text-accent">
            <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">
              {p.title}
            </Link>
          </h3>
          <p className="shrink-0 text-sm text-muted">{p.minutes} min</p>
        </li>
      ))}
    </ul>
  );
}
