export const metadata = { title: "About — Vanguard" };

export default function AboutPage() {
  return (
    <main>
      <div className="page-header">
        <div className="wrap">
          <span className="eyebrow" style={{ color: "var(--brick)" }}>About Vanguard</span>
          <h1 className="page-header-title">Reporting worth reading</h1>
          <p className="page-header-copy">
            Vanguard is an independent news desk covering World, U.S., Business, Finance, Entertainment,
            Technology, Politics and Sports.
          </p>
        </div>
      </div>

      <section className="section" style={{ borderTop: "none" }}>
        <div className="wrap">
          <div className="static-content">
            <p>
              Vanguard was founded on a simple bet: that readers following defense and
              military affairs are better served by fewer, carefully reported stories than
              by an endless feed of press releases. Several of our reporters served before
              they wrote, and it shows in the questions they ask.
            </p>
            <h2>What we cover</h2>
            <p>
              Our desks are organised around World, U.S., Business, Finance, Entertainment, Technology,
              Politics and Sports, with correspondents focused on the stories and developments
              that matter most to readers. We think that
              produces sharper questions, even when it means slower coverage.
            </p>
            <h2>How we're funded</h2>
            <p>
              Vanguard is funded by reader subscriptions and a small print edition, published
              quarterly. We do not run programmatic advertising, and we do not accept
              sponsored editorial content.
            </p>
            <h2>Get in touch</h2>
            <p>
              Story tips, corrections and general enquiries are all welcome — see our{" "}
              <a href="/contact" style={{ textDecoration: "underline" }}>contact page</a>{" "}
              for the right address to use.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
