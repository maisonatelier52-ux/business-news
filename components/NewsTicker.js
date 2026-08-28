import { getAllPosts } from "@/lib/data";

export default function NewsTicker() {
  const headlines = getAllPosts()
    .slice(0, 6)
    .map((p) => p.title);
  const loop = [...headlines, ...headlines];

  return (
    <section className="news-ticker" aria-label="Breaking News">
      <div className="ticker-label"><span aria-hidden="true">♨</span> Breaking News</div>
      <div className="ticker-viewport">
        <div className="ticker-track">
          {loop.map((title, i) => (
            <span key={i}>{title}</span>
          ))}
        </div>
      </div>
      <div className="ticker-arrow" aria-hidden="true">→</div>
    </section>
  );
}
