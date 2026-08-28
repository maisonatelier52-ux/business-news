"use client";

import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/data";
import { useSubscribe } from "@/lib/SubscribeContext";

export default function Footer() {
  const { open: openSubscribe } = useSubscribe();
  return (
    <footer className="site-footer foxiz-footer">
      <div className="wrap">
        <div className="footer-main-grid">
          <div className="footer-brand-block">
            <Image src="/logo-inverse.svg" alt="Vanguard" width={180} height={40} />
            <div className="footer-socials"><a href="#">f</a><a href="#">𝕏</a><a href="#">▶</a><a href="#">◎</a><a href="#">in</a></div>
          </div>
          <div className="footer-col"><h4>Company</h4><Link href="/privacy">Privacy Policy</Link><Link href="/privacy">Editorial Policy</Link><Link href="/about">Accessibility Statement</Link><Link href="/contact">Contact US</Link><Link href="/contact">Feedback</Link><Link href="#">Advertisement</Link></div>
          <div className="footer-col"><h4>More Info</h4><Link href="#">Newsletter</Link><Link href="/technology">Technology</Link><Link href="/world">World</Link><Link href="/business">Business</Link><Link href="/politics">Politics</Link><Link href="/sports">Sports</Link></div>
          <div className="footer-signup">
            <div className="footer-signup-title"><span>▤</span><strong>Sign Up For Free</strong></div>
            <p>Subscribe to our newsletter and don&apos;t miss out on our programs, webinars and trainings.</p>
            <div className="footer-form"><input placeholder="Your email address" /><button onClick={openSubscribe}>Sign Up Now</button></div>
            <label><input type="checkbox" /> I have read and agree to the terms &amp; conditions</label>
          </div>
        </div>
        <div className="footer-bottom-line">
          <button onClick={openSubscribe}>Join Community</button>
          <span>Vanguard News &amp; Education. Built for modern readers.</span>
        </div>
      </div>
    </footer>
  );
}
