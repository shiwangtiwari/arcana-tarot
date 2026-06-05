"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, Star } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/shop", label: "Shop" },
    { href: "/booking", label: "Book a Reading" },
    { href: "/blog", label: "Writings" },
    { href: "/about", label: "About" },
  ];

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      transition: "all 0.4s ease",
      background: scrolled ? "rgba(10,10,15,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "1px solid transparent",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
          <Star size={14} color="var(--gold)" fill="var(--gold)" />
          <span style={{ fontFamily: "var(--font-display)", fontSize: "17px", color: "var(--ivory)", letterSpacing: "0.14em" }}>ARCANA</span>
          <Star size={14} color="var(--gold)" fill="var(--gold)" />
        </Link>

        <nav style={{ display: "flex", gap: "36px", alignItems: "center" }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--ivory-dim)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--ivory-dim)")}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link href="/checkout" style={{ color: "var(--ivory-dim)", textDecoration: "none", position: "relative" }}>
            <ShoppingBag size={20} />
          </Link>
          <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: "var(--ivory-dim)", cursor: "pointer" }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div style={{ background: "var(--obsidian-2)", borderTop: "1px solid rgba(201,168,76,0.1)", padding: "28px 24px", display: "flex", flexDirection: "column", gap: "20px" }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ fontFamily: "var(--font-display)", fontSize: "16px", letterSpacing: "0.1em", color: "var(--ivory)", textDecoration: "none" }}>
              {l.label}
            </Link>
          ))}
          <div className="divider-gold" />
          <Link href="/booking" onClick={() => setOpen(false)}>
            <button className="btn-gold" style={{ width: "100%" }}>Book a Reading</button>
          </Link>
        </div>
      )}
    </header>
  );
}
