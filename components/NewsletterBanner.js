"use client";

import { useState } from "react";

export default function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section className="section section--ink">
      <div className="wrap">
        <div className="newsletter-banner">
          <div>
            <span className="eyebrow" style={{ color: "var(--gold)" }}>Newsletter</span>
            <h2 className="newsletter-title" style={{ marginTop: 10 }}>
              Vanguard, straight to your inbox
            </h2>
          </div>
          {submitted ? (
            <p style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--gold)" }}>
              Thanks — check your inbox next Friday.
            </p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                required
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-outline-paper">
                Sign up
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
