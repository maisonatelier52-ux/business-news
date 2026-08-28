import Link from "next/link";
import { formatDate, getPostHref } from "@/lib/data";

export default function MostPopular({ posts }) {
  return (
    <aside className="popular-list">
      <div className="popular-title">Most Popular</div>
      {posts.map((post, i) => (
        <Link href={getPostHref(post)} key={post.slug} className="popular-item">
          <span className="popular-num">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className="popular-item-title">{post.title}</div>
            <p className="popular-item-excerpt">{post.excerpt.slice(0, 80)}…</p>
            <span className="popular-item-date">{formatDate(post.date)}</span>
          </div>
        </Link>
      ))}
    </aside>
  );
}
