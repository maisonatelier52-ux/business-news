import Link from "next/link";
import Image from "next/image";
import { getAuthorBySlug, getCategoryBySlug, getPostHref, formatDate } from "@/lib/data";
import { photo } from "@/lib/images";

export default function HeroSection({ post }) {
  const category = getCategoryBySlug(post.category);
  const author = getAuthorBySlug(post.author);

  return (
    <section className="hero">
      <div className="wrap">
        <div className="spine-row">
          <div className="spine-rule">
            <span className="spine-label">Lead Story</span>
          </div>
          <div className="hero-grid">
            <Link href={getPostHref(post)} className="hero-media">
              <span className="hero-category tag" style={{ color: category?.tint }}>
                {category?.name}
              </span>
              <Image
                src={photo(post.image, 1000, 640)}
                alt={post.title}
                width={1000}
                height={640}
                priority
              />
            </Link>
            <div>
              <span className="eyebrow" style={{ color: "var(--brick)" }}>
                {formatDate(post.date)} · {post.readTime} min read
              </span>
              <Link href={getPostHref(post)}>
                <h1 className="hero-title">{post.title}</h1>
              </Link>
              <p className="hero-excerpt">{post.excerpt}</p>
              <div className="meta-row">
                <span>By</span>
                <Link href={`/author/${author.slug}`} style={{ fontWeight: 600, color: "var(--ink)" }}>
                  {author.name}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
