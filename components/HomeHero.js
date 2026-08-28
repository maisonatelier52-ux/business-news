import Link from "next/link";
import Image from "next/image";
import { getCategoryBySlug, getPostHref, formatDate } from "@/lib/data";
import { photo } from "@/lib/images";

function LeadCard({ post }) {
  const category = getCategoryBySlug(post.category);
  return (
    <article className="hero-lead-card">
      <Link href={getPostHref(post)} className="hero-lead-media">
        <Image src={photo(post.image, 1100, 690)} alt={post.title} width={1100} height={690} priority />
      </Link>
      <Link href={getPostHref(post)}><h1 className="hero-lead-title">{post.title}</h1></Link>
      <div className="hero-meta-row"><span className="cat">{category?.name}</span><span className="dim">|</span><span className="dim">{formatDate(post.date)}</span><span className="dim">|</span><span className="dim">{post.readTime} MIN READ</span></div>
      <p className="hero-excerpt">{post.excerpt}</p>
    </article>
  );
}

function StackItem({ post }) {
  const category = getCategoryBySlug(post.category);
  return (
    <article className="hero-stack-item">
      <Link href={getPostHref(post)} className="hero-stack-media">
        <Image src={photo(post.image, 650, 405)} alt={post.title} width={650} height={405} />
      </Link>
      <Link href={getPostHref(post)}><h3 className="hero-stack-title">{post.title}</h3></Link>
      <div className="hero-meta-row"><span className="cat">{category?.name}</span><span className="dim">|</span><span className="dim">{formatDate(post.date)}</span></div>
    </article>
  );
}

export default function HomeHero({ lead, stack }) {
  return (
    <section className="home-hero">
      <div className="wrap">
        <div className="hero-triple">
          <LeadCard post={lead} />

          <div className="hero-stack">
            {stack.map((post) => <StackItem key={post.slug} post={post} />)}
          </div>

          <aside className="hero-aside">
            <div className="promo-box">
              <div className="promo-box-copy">⌁ Wake up with our popular morning roundup of the day&apos;s top military and defense stories</div>
              <div className="promo-box-media"><Image src={photo("vanguard-briefing", 700, 440)} alt="Morning briefing" width={700} height={440} /></div>
              <button className="promo-listen-btn" type="button">Listen Now ▶</button>
            </div>
            <div className="newsletter-box">
              <div className="newsletter-box-title">Stay Updated</div>
              <p className="newsletter-box-copy">Get the latest headlines, discounts for the military community, and guides to maximize your benefits.</p>
              <div className="newsletter-box-social"><a href="#">f</a><a href="#">𝕏</a><a href="#">▶</a><a href="#">◔</a></div>
              <button className="newsletter-subscribe" type="button">Subscribe</button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
