import { notFound, redirect } from "next/navigation";
import { posts, getPostBySlug, getPostHref } from "@/lib/data";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default function LegacyPostRedirect({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();
  redirect(getPostHref(post));
}
