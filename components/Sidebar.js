import Link from "next/link";
import Image from "next/image";
import { getPopularPosts, getPostHref, formatDate } from "@/lib/data";
import { photo } from "@/lib/images";
import TrendingCarousel from "./TrendingCarousel";

export default function Sidebar() {
  const popular = getPopularPosts(4);

  return (
    <aside>
      <TrendingCarousel posts={popular.slice(0, 3)} />

      <div className="sidebar-widget">
        <div className="widget-title">Most Read</div>
        <div className="widget-list">
          {popular.map((post, i) => (
            <Link
              href={getPostHref(post)}
              key={post.slug}
              style={{ display: "flex", gap: 14, alignItems: "flex-start" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 20,
                  fontWeight: 600,
                  color: "var(--line)",
                  lineHeight: 1,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span style={{ display: "block", fontWeight: 600, fontSize: 15, marginBottom: 4 }}>
                  {post.title}
                </span>
                <span className="meta-row">{formatDate(post.date)}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="sidebar-widget" style={{ textAlign: "center" }}>
        <div className="widget-title">Print Edition</div>
        <Image
          src={photo("vanguard-print-cover", 340, 460)}
          alt="Vanguard quarterly print edition cover"
          width={220}
          height={298}
          style={{ margin: "0 auto 16px", borderRadius: 2 }}
        />
        <p style={{ fontSize: 13.5, color: "var(--slate)", marginBottom: 16 }}>
          Issue 03 — out now. Sixty pages on readiness, procurement and the ranks, printed quarterly.
        </p>
        <a href="#" className="btn btn-outline-ink" style={{ width: "100%" }}>
          Buy the issue
        </a>
      </div>
    </aside>
  );
}
