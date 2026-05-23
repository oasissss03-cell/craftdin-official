"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthModal } from "./AuthModal";
import { useAuth } from "./AuthProvider";

const links = [
  ["Servers to Play", "/servers"],
  ["Talent Marketplace", "/marketplace"],
  ["Hiring", "/hiring"],
  ["Teams", "/communities"],
  ["Profiles", "/profiles"],
  ["About Us", "/about"]
];

export function SiteChrome({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalMode, setModalMode] = useState(null);
  const { user, signOut } = useAuth();

  return (
    <div className="site-shell">
      <header className={`nav ${menuOpen ? "open" : ""}`}>
        <Link className="brand" href="/" aria-label="CraftdIn home">
          <span className="brand-mark">C</span>
          <span>CraftdIn</span>
        </Link>
        <nav className="nav-links" aria-label="Primary navigation">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="nav-actions">
          {user ? (
            <>
              <Link className="ghost-button" href="/dashboard">Dashboard</Link>
              <button className="primary-button small" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <>
              <button className="ghost-button" onClick={() => setModalMode("login")}>Log in</button>
              <button className="primary-button small" onClick={() => setModalMode("register")}>Join beta</button>
            </>
          )}
        </div>
        <button className="menu-button" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
      </header>
      {children}
      <footer className="footer">
        <Link className="brand" href="/"><span className="brand-mark">C</span><span>CraftdIn</span></Link>
        <div className="footer-links">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
      </footer>
      <AuthModal mode={modalMode} onClose={() => setModalMode(null)} />
    </div>
  );
}
