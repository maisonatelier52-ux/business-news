import Link from "next/link";
import Image from "next/image";
import { getCategoryBySlug, getPostHref } from "@/lib/data";
import { photo } from "@/lib/images";

export default function BadgeCard({ post }) {
  const category = getCategoryBySlug(post.category);

  return (
    <article>
      <Link href={getPostHref(post)} className="badge-card-media">
        <span className="badge-pill" style={{ background: category?.tint }}>
          {category?.name}
        </span>
        <Image src={photo(post.image, 500, 375)} alt={post.title} width={500} height={375} />
      </Link>
      <Link href={getPostHref(post)}>
        <h3 className="badge-card-title">{post.title}</h3>
      </Link>
      <p className="badge-card-excerpt">{post.excerpt}</p>
    </article>
  );
}
