"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteCategories } from "@/lib/data";
import SideMenu from "./SideMenu";
import SearchOverlay from "./SearchOverlay";
import NewsTicker from "./NewsTicker";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const navItems = siteCategories.filter((item) => item.slug !== "authors").slice(0, 8);

  return (
    <>
      <div className="foxiz-header-shell">
      <div className="foxiz-topbar">
        <div className="foxiz-topbar-inner">
          <Link href="/" className="foxiz-logo-wrap" aria-label="Vanguard home">
            <Image src="/logo.svg" alt="Vanguard" width={180} height={40} priority />
          </Link>
          <div className="foxiz-top-actions">
            <div className="foxiz-socials" aria-label="Social links">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="X">𝕏</a>
              <a href="#" aria-label="YouTube">▶</a>
            </div>
            <button className="foxiz-search" onClick={() => setSearchOpen(true)} aria-label="Search">
              <span className="search-glass" />
              <span>Search Headlines, News...</span>
              <b>→</b>
            </button>
          </div>
        </div>
      </div>

      <header className="foxiz-header">
        <div className="foxiz-nav-wrap">
          <button className="foxiz-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <span>☰</span>
            <strong>MENU</strong>
          </button>
          <nav className="foxiz-main-nav" aria-label="Primary">
            {navItems.map((c) => (
              <Link key={c.slug} href={c.href} className={pathname === c.href ? "is-active" : ""}>
  {c.name}
</Link>
            ))}
          </nav>
          <div className="foxiz-nav-tools">
            <button aria-label="Account">♙</button>
            <button aria-label="Notifications">♧</button>
            <button aria-label="Theme">☼</button>
          </div>
        </div>
      </header>

      <NewsTicker />
      </div>

      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
