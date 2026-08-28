import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { siteCategories, getPostsByCategory, getAuthorBySlug, getPostHref, formatDate } from "@/lib/data";
import { photo } from "@/lib/images";

export function generateStaticParams() {
  return siteCategories
    .filter((item) => item.slug !== "home" && item.slug !== "authors")
    .map((item) => ({ section: item.slug }));
}

export function generateMetadata({ params }) {
  const category = siteCategories.find((item) => item.slug === params.section);
  return { title: category ? `${category.name} — Vanguard` : "Vanguard" };
}

const descriptions = {
  "health-conditions": "The latest reporting, research and practical information covering major health conditions, treatments and everyday wellbeing.",
  world: "The latest stories, analysis and reporting from around the world, with context on the events shaping global affairs.",
  us: "The latest stories, analysis and reporting from the U.S. section, covering people, policy, institutions and events.",
  business: "Business news, analysis and practical reporting on companies, markets, leadership and the wider economy.",
  finance: "Financial news and analysis covering markets, money, investing, banking and the forces shaping the economy.",
  entertainment: "The latest entertainment stories, culture, personalities and trends from across the industry.",
  technology: "Technology news and analysis covering innovation, digital trends, products, research and the future of tech.",
  politics: "Politics news, analysis and reporting on governments, lawmakers, elections and the decisions shaping public life.",
  sports: "The latest sports stories, analysis, results and features from teams, athletes and major competitions.",
};

function Meta({ post }) {
  const author = getAuthorBySlug(post.author);
  return (
    <div className="category-meta-ref">
     
      <span>•</span>
      <span>{formatDate(post.date)}</span>
    </div>
  );
}

function CategoryBadge({ children }) {
  return <span className="category-badge-ref">{children}</span>;
}

function MiniStory({ post }) {
  return (
    <article className="ref-mini-story">
      <Link href={getPostHref(post)} className="ref-mini-image">
        <Image src={photo(post.image, 260, 170)} alt={post.title} width={260} height={170} />
      </Link>
      <div className="ref-mini-copy">
        <Link href={getPostHref(post)}><h3>{post.title}</h3></Link>
        <Meta post={post} />
      </div>
    </article>
  );
}

function MoreStory({ post }) {
  return (
    <article className="ref-more-card">
      <Link href={getPostHref(post)} className="ref-more-image">
        <Image src={photo(post.image, 360, 240)} alt={post.title} width={360} height={240} />
      </Link>
      <CategoryBadge>{post.category}</CategoryBadge>
      <Link href={getPostHref(post)}><h3>{post.title}</h3></Link>
      <p>{post.excerpt}</p>
      <Meta post={post} />
    </article>
  );
}

export default function SiteCategoryPage({ params }) {
  const category = siteCategories.find((item) => item.slug === params.section);
  if (!category || category.slug === "home" || category.slug === "authors") notFound();

  const posts = getPostsByCategory(category.slug);
  if (!posts.length) notFound();

  // The reference archive is deliberately editorial and compact:
  // one tall card + one text/image feature + two mini stories, then a five-card grid.
  const main = posts[0];
  const leftCard = posts[1] || posts[0];
  const miniOne = posts[2] || posts[0];
  const miniTwo = posts[3] || posts[1] || posts[0];
  const moreStories = [leftCard, main, miniOne, miniTwo, ...posts.slice(4, 9)].slice(0, 10);

  return (
    <main className="category-reference-page">
      <div className="category-reference-wrap">
        <div className="category-breadcrumb">Home &gt; Blog &gt; {category.name}</div>

        <header className="category-reference-intro">
          <h1>{category.name}</h1>
          <p>{descriptions[category.slug] || `The latest stories, analysis and reporting from the ${category.name} section.`}</p>
        </header>

        <section className="category-editor-picks" aria-label="Editor's Top Picks">
          <article className="ref-tall-card">
            <Link href={getPostHref(leftCard)} className="ref-tall-image">
              <Image src={photo(leftCard.image, 420, 620)} alt={leftCard.title} width={420} height={620} priority />
            </Link>
            <div className="ref-tall-overlay">
              <CategoryBadge>{category.name}</CategoryBadge>
              <Link href={getPostHref(leftCard)}><h2>{leftCard.title}</h2></Link>
              <p>{leftCard.excerpt}</p>
              <Meta post={leftCard} />
            </div>
          </article>

          <div className="ref-feature-column">
            <div className="ref-feature-label">Editor&apos;s Top Picks</div>
            <div className="ref-feature-top">
              <div className="ref-feature-copy">
                <Link href={getPostHref(main)}><h2>{main.title}</h2></Link>
                <p>{main.excerpt}</p>
                <Meta post={main} />
              </div>
              <Link href={getPostHref(main)} className="ref-feature-image">
                <Image src={photo(main.image, 520, 360)} alt={main.title} width={520} height={360} />
              </Link>
            </div>

            <div className="ref-mini-grid">
              <MiniStory post={miniOne} />
              <MiniStory post={miniTwo} />
            </div>
          </div>
        </section>

        <section className="category-reference-banner">
          <div className="ref-banner-image" />
          <div className="ref-banner-copy">
            <h2>Your one-stop resource for news and education.</h2>
            <p>Your one-stop resource for the latest news, useful information and education.</p>
            <Link href="#more-stories">Sign Up for Free</Link>
          </div>
        </section>

        <section className="category-more-reference" id="more-stories">
          <div className="ref-section-title">
            <h2>More from {category.name}</h2>
            <span />
          </div>
          <div className="ref-more-grid">
            {moreStories.map((post, index) => <MoreStory key={`${post.slug}-${index}`} post={post} />)}
          </div>
        </section>
      </div>
    </main>
  );
}
