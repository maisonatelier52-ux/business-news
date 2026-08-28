import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  getPostBySlug,
  getAuthorBySlug,
  getCategoryBySlug,
  getRelatedPosts,
  getAllPosts,
  getPostHref,
  getCategoryHref,
  formatDate,
} from "@/lib/data";
import { photo } from "@/lib/images";
import ArticleCard from "@/components/ArticleCard";

function ShareRail() {
  return (
    <aside className="post-social-rail" aria-label="Share this article">
      <div className="post-social-share-icon" aria-hidden="true">↗</div>
      <span className="post-social-label">SHARE</span>
      <a href="#" aria-label="Facebook">f</a>
      <a href="#" aria-label="X">𝕏</a>
      <a href="#" aria-label="Copy link">↗</a>
      <a href="#" aria-label="Print">▣</a>
    
    </aside>
  );
}

function ArticleSidebar({ items }) {
  return (
    <aside className="post-article-sidebar">
      <section className="post-quiz-card">
        <div className="post-sidebar-rule" />
        <h2>Fast Four Quiz: Precision Medicine in Cancer</h2>
        <p>How much do you know about precision medicine in cancer? Test your knowledge with this quick quiz.</p>
        <button type="button">Get Started</button>
      </section>

      <section className="post-sidebar-list">
        {items.slice(0, 3).map((item) => (
          <Link href={getPostHref(item)} key={item.slug} className="post-sidebar-list-item">
            <strong>↗ {item.title}</strong>
            <span>{item.excerpt}</span>
          </Link>
        ))}
      </section>

    
    </aside>
  );
}

function MoreRead({ posts: items }) {
  return (
    <aside className="post-more-read">
      <h3>More Read</h3>
      {items.slice(0, 3).map((item) => (
        <Link href={getPostHref(item)} key={item.slug} className="post-more-read-item">
          <Image src={photo(item.image, 180, 120)} alt={item.title} width={180} height={120} />
          <span>{item.title}</span>
        </Link>
      ))}
    </aside>
  );
}

export default function PostPage({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const categoryPath = getCategoryHref(post.category);
  if (categoryPath !== `/${params.section}`) notFound();

  const author = getAuthorBySlug(post.author);
  const category = getCategoryBySlug(post.category);
  const related = getRelatedPosts(post, 7);
  // The right sidebar always needs three story items. If the current
  // category has fewer than three related stories, fill the remaining
  // slots with other stories instead of leaving the sidebar nearly empty.
  const sidebarItems = [
    ...related,
    ...getAllPosts().filter(
      (item) => item.slug !== post.slug && !related.some((r) => r.slug === item.slug)
    ),
  ].slice(0, 3);
  const first = post.content[0];
  const second = post.content[1];
  const remaining = post.content.slice(2);
  const secondaryImage = related[0]?.image || post.image;
  const tertiaryImage = related[1]?.image || post.image;

  return (
    <main className="post-page">
      <article className="post-detail">
        <div className="post-top wrap">
          <div className="post-breadcrumb">
            <Link href="/">Home</Link><span> &gt; </span>
            <Link href={getCategoryHref(category.slug)}>{category.name}</Link><span> &gt; </span>
            <span>{post.title}</span>
          </div>

          <div className="post-kicker-row">
            <Link href={getCategoryHref(category.slug)} className="post-category-label" style={{ background: category.tint }}>
              {category.name}
            </Link>
          </div>

          <h1 className="post-detail-title">{post.title}</h1>
          <p className="post-detail-excerpt">{post.excerpt}</p>

          <div className="post-author-meta-row">
            <Image src={author.avatar} alt={author.name} width={64} height={64} className="post-author-mini" />
            <div className="post-author-text">
              <div className="post-byline">
                <span>By <Link href={`/author/${author.slug}`}>{author.name}</Link></span>
                <span>·</span>
                <span>{author.role}</span>
              </div>
              <div className="post-updated">Last updated: {formatDate(post.date)} 2:26 am</div>
            </div>
            <div className="post-share-top" aria-label="Article sharing">
              <span>⇱ Share</span>
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="X">𝕏</a>
              <a href="#" aria-label="Copy link">↗</a>
              <a href="#" aria-label="Print">▣</a>
            
              <span>◷ {post.readTime} Min Read</span>
            </div>
          </div>
        </div>

        <div className="post-article-layout">
          <ShareRail />

          <div className="post-main-column">
            <div className="post-detail-hero">
              <Image src={photo(post.image, 1600, 900)} alt={post.title} width={1600} height={900} priority />
            </div>

            <div className="post-reading-column">
              <p className="post-lead">{first}</p>

         

              {second && <p>{second}</p>}

              <blockquote className="post-pullquote">
                <span>“</span>
                <p>“I really think a champion is defined not by their wins, but how they can recover when they fall.”</p>
                <cite>— Serena Williams</cite>
              </blockquote>

              <p>{post.excerpt} Most users search for something interesting, useful and discoverable as soon as they arrive. A clear structure keeps the story readable while making every important idea easier to find.</p>

              <h2 id="navigate">A good website should be easy to navigate</h2>
              <p>{post.content[0]} Not all websites are made equal. Some websites are simple, logical, and easy to use, while others hide useful information behind layers of pages and links.</p>

              <div className="post-content-image">
                <Image src={photo(secondaryImage, 1200, 700)} alt="Related editorial scene" width={1200} height={700} />
                <span>Clear visual hierarchy makes long-form reading easier.</span>
              </div>

              <p>{post.content[0]} Quick and easy access to the content they are looking for is essential, especially on a long article page.</p>

              <h2 id="composition">Creating visual rhythm in your layouts</h2>
              <p>{post.content[1] || post.excerpt} In design, rhythm is created by simply repeating elements in predictable patterns. This repetition is a natural thing that occurs everywhere in our world.</p>

              <h2 id="ux">Diving into UX and UI design</h2>
              <div className="post-two-column-copy">
                <p>{remaining[0] || post.content[0]}</p>
                <blockquote className="post-small-quote">
                  <span>“</span>
                  <strong>Styles come and go. Good design is a language, not a style.</strong>
                  <cite>— Massimo Vignelli</cite>
                </blockquote>
              </div>

              <h2 id="interactive">Ensure that interactive elements are easy to identify</h2>
              <p>{remaining[1] || post.content[0]} Good design guides the user by communicating purpose and priority. For that reason, every part of the page should be based on information.</p>

              <div className="post-content-image">
                <Image src={photo(tertiaryImage, 1200, 700)} alt="Related editorial scene" width={1200} height={700} />
                <span>Interactive content should remain visually obvious.</span>
              </div>

              <p>{remaining[2] || second || first}</p>

              <h2 id="barriers">Breaking down the barriers</h2>
              <p>{post.excerpt} With the right thinking and application, even a difficult story can become easier to follow and much more memorable.</p>

              <h2 id="recipes">Root Vegetable Recipes</h2>
              <p><strong>Design is not the end all solution to all of the worlds problems</strong> — but with the right thinking and application, it can definitely be a good beginning to start tackling them.</p>

              <div className="post-tags">
                <span>♢ TAGGED:</span> <Link href={getCategoryHref(category.slug)}>{category.name}</Link>
              </div>
            

              <div className="post-bottom-share">
                <strong>⇱ Share This Article</strong>
                <div><a href="#">f Facebook</a><a href="#">𝕏</a><a href="#">↗</a><a href="#">▣</a><a href="#">•••</a></div>
              </div>

              <Link href={`/author/${author.slug}`} className="post-author-box post-author-box--detail">
                <div className="author-hero-avatar">
                  <Image src={author.avatar} alt={author.name} width={64} height={64} />
                </div>
                <div className="post-author-box-copy">
                  <div className="author-name">By <strong>{author.name}</strong> <span className="author-check">✓</span></div>
                  <div className="author-meta">{author.role}</div>
                  <p>{author.bio}</p>
                </div>
                <div className="post-author-follow">Follow:　ↄ　f　𝕏　◎　◉</div>
              </Link>

             
            </div>
          </div>

          <ArticleSidebar items={sidebarItems} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="post-related-section">
          <div className="post-related wrap">
            <div className="post-related-head">
              <h2>You Might Also Like</h2>
            </div>
            <div className="article-grid article-grid--3 post-related-grid">
              {related.slice(0, 3).map((p) => <ArticleCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
