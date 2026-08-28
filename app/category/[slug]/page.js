import { notFound, redirect } from "next/navigation";
import { categories, getCategoryBySlug } from "@/lib/data";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default function LegacyCategoryRedirect({ params }) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();
  redirect(category.href);
}
