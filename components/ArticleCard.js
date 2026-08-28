import Link from "next/link";
import Image from "next/image";
import { getAuthorBySlug, getCategoryBySlug, getPostHref, formatDate } from "@/lib/data";
import { photo } from "@/lib/images";

export default function ArticleCard({ post, variant = "grid" }) {
  const category = getCategoryBySlug(post.category);
  const author = getAuthorBySlug(post.author);
  const isRow = variant === "row";

  return (
    <article className={`article-card${isRow ? " article-card--row" : ""}`}>
      <Link href={getPostHref(post)} className="article-card-media">
        <Image
          src={photo(post.image, isRow ? 200 : 700, isRow ? 200 : 520)}
          alt={post.title}
          width={isRow ? 96 : 700}
          height={isRow ? 96 : 520}
        />
      </Link>
      <div>
        <span className="tag" style={{ color: category?.tint }}>
          {category?.name}
        </span>
        <Link href={getPostHref(post)}>
          <h3 className="article-card-title">{post.title}</h3>
        </Link>
        {!isRow && <p className="article-card-excerpt">{post.excerpt}</p>}
        <div className="meta-row">
          <Link href={`/author/${author.slug}`}>{author.name}</Link>
          <span className="dot">—</span>
          <span>{formatDate(post.date)}</span>
        </div>
      </div>
    </article>
  );
}
