import { notFound } from "next/navigation";
import { posts, getPostBySlug, getCategoryBySlug, getCategoryHref } from "@/lib/data";
import PostPage from "@/components/PostDetailPage";

export function generateStaticParams() {
  return posts.map((p) => ({ section: p.category, slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  return { title: post ? `${post.title} — Vanguard` : "Vanguard" };
}

export default function CategoryPostPage({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const category = getCategoryBySlug(post.category);
  if (!category || getCategoryHref(post.category) !== `/${params.section}`) notFound();

  return <PostPage params={params} />;
}
