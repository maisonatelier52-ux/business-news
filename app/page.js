import Link from "next/link";
import Image from "next/image";
import { getAllPosts, getFeaturedPosts, getCategoryBySlug, getPostHref } from "@/lib/data";
import { photo } from "@/lib/images";
import SubscribeButton from "@/components/SubscribeButton";

function CategoryLabel({ post }) {
  const category = getCategoryBySlug(post.category);
  return <span className="home-category" style={{ background: category?.tint || "#2b5a88" }}>{category?.name}</span>;
}

function Author({ name = "Rachel" }) {
  return <div className="home-author">By <strong>{name}</strong></div>;
}

function StoryCard({ post, className = "" }) {
  return (
    <article className={`home-story-card ${className}`}>
      <Link href={getPostHref(post)} className="story-image"><Image src={photo(post.image, 640, 420)} alt={post.title} width={640} height={420} /></Link>
      <CategoryLabel post={post} />
      <Link href={getPostHref(post)}><h3>{post.title}</h3></Link>
      <p>{post.excerpt}</p>
      <Author />
    </article>
  );
}

function SectionHead({ title, color = "#e92f3b" }) {
  return <div className="foxiz-section-head"><h2><span style={{ background: color }} />{title}</h2><Link href="#">View All</Link></div>;
}

function SignupBanner() {
  return <div className="signup-banner">
    <div className="signup-person"><Image src={photo("vanguard-doctor", 250, 320)} alt="Doctor" width={250} height={320} /></div>
    <div className="signup-copy"><h2>Sign Up for Free</h2><p>Subscribe to our newsletter and don&apos;t miss out on our programs, webinars and trainings.</p></div>
    <div className="signup-form"><div><input placeholder="Your email address" /><SubscribeButton>Sign Up Now</SubscribeButton></div><label><input type="checkbox" /> I have read and agree to the terms &amp; conditions</label></div>
  </div>;
}

function AdBanner() {
  return <div className="ad-strip"><span>- Advertisement -</span><div className="ad-art"><strong>HEALTH<br />FOR YOU</strong><b>Learn More</b><em>+</em></div></div>;
}

function Hero({ posts }) {
  const lead = posts[0];
  const cards = posts.slice(1, 5);
  return <section className="home-hero foxiz-home-hero">
    <div className="wrap">
      <div className="home-hero-grid">
        <div className="hero-main-area">
          <article className="hero-main-card">
            <div className="hero-main-copy">
              <CategoryLabel post={lead} />
              <Link href={getPostHref(lead)}><h1>{lead.title}</h1></Link>
              <p>{lead.excerpt}</p>
              <Author />
            </div>
            <Link href={getPostHref(lead)} className="hero-main-image">
              <Image src={photo(lead.image, 900, 580)} alt={lead.title} width={900} height={580} priority />
            </Link>
          </article>
          <div className="hero-bottom-grid">
            {cards.map((post) => <StoryCard key={post.slug} post={post} />)}
          </div>
        </div>
        <aside className="hero-news-rail">
          <div className="rail-top-line" />
          <h3>Fast Four Quiz: Precision Medicine in Cancer</h3>
          <p>How much do you know about precision medicine in cancer? Test your knowledge with this quick quiz.</p>
          <button>Get Started</button>
          {posts.slice(1, 5).map((p, i) => <Link key={p.slug + i} href={getPostHref(p)} className="rail-item">
            <strong>↗ {p.title}</strong>
            <span>{p.excerpt.slice(0, 95)}...</span>
          </Link>)}
        </aside>
      </div>
    </div>
  </section>;
}

function FeaturedSection({ posts }) {
  const [feature, a, b, c, d] = posts;
  return <section className="featured-section"><div className="wrap"><div className="featured-grid">
    <article className="featured-cover"><Link href={getPostHref(feature)}><Image src={photo(feature.image, 620, 900)} alt={feature.title} width={620} height={900} /><div className="cover-overlay"><CategoryLabel post={feature} /><h2>{feature.title}</h2><Author /></div></Link></article>
    <div className="featured-middle"><StoryCard post={a} className="horizontal-story" /><StoryCard post={b} className="horizontal-story" /><div className="mini-row"><StoryCard post={c} /><StoryCard post={d} /></div></div>
    <StoryCard post={posts[5]} className="featured-right" />
  </div></div></section>;
}

function CategoryBlocks({ posts }) {
  return <section className="category-blocks"><div className="wrap"><div className="category-grid">
    <div><SectionHead title="Anatomy" color="#ef3c45" /><div className="category-feature"><StoryCard post={posts[0]} /></div></div>
    <div><SectionHead title="Health Conditions" color="#2946d8" /><div className="health-layout"><StoryCard post={posts[3]} className="health-feature" /><div className="health-list">{posts.slice(3,6).map((p)=><StoryCard key={p.slug} post={p} className="tiny-horizontal" />)}</div></div></div>
  
  </div></div></section>;
}

function EducationBanner() {
  return <section className="education-banner"><div className="education-bg" style={{ backgroundImage: `url(${photo("medical-heart-banner", 1400, 420)})` }}><div><h2>Your one-stop resource for medical news and education.</h2><p>Your one-stop resource for medical news and education.</p><button>Sign Up for Free</button></div></div></section>;
}

function NutritionLab({ posts }) {
  return <section className="nutrition-lab"><div className="wrap"><div className="nl-grid">
    <div><SectionHead title="Nutrition & Fitness" color="#6c20ef" /><div className="nl-feature"><StoryCard post={posts[0]} /></div><div className="nl-side"><StoryCard post={posts[1]} className="tiny-horizontal" /><StoryCard post={posts[2]} className="tiny-horizontal" /></div></div>
    <div><SectionHead title="Laboratory" color="#4285e8" /><div className="lab-grid">{posts.slice(3,8).map(p=><StoryCard key={p.slug} post={p} />)}</div></div>
  </div></div></section>;
}

function MoreStories({ posts }) {
  return <section className="more-stories-home"><div className="wrap"><SectionHead title="More Stories" color="#111" /><div className="more-grid">{posts.slice(0,8).map(p=><article key={p.slug} className="more-home-card"><Link href={getPostHref(p)}><Image src={photo(p.image, 360, 240)} alt={p.title} width={360} height={240} /></Link><div><Link href={getPostHref(p)}><h3>{p.title}</h3></Link><p>{p.excerpt}</p><Author /></div></article>)}</div><button className="show-more">Show More</button></div></section>;
}

export default function HomePage() {
  const all = getAllPosts();
  const featured = getFeaturedPosts();
  const pool = [...featured, ...all.filter(p => !featured.some(f=>f.slug===p.slug))];
  return <main className="foxiz-home">
    <Hero posts={pool.slice(0,5)} />
    <AdBanner />
    <FeaturedSection posts={pool.slice(0,8)} />
    <SignupBanner />
    <CategoryBlocks posts={pool.slice(0,8)} />
    <EducationBanner />
    <NutritionLab posts={pool.slice(0,8)} />
    <MoreStories posts={pool.slice(2,10)} />
  </main>;
}
