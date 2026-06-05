"use client";
import Link from "next/link";
import { Star, Music, PlayCircle, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--obsidian-2)", borderTop: "1px solid rgba(201,168,76,0.15)", padding: "60px 24px 32px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "48px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <Star size={14} color="var(--gold)" fill="var(--gold)" />
              <span style={{ fontFamily: "var(--font-display)", fontSize: "16px", color: "var(--ivory)", letterSpacing: "0.14em" }}>ARCANA</span>
              <Star size={14} color="var(--gold)" fill="var(--gold)" />
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)", lineHeight: "1.8", maxWidth: "260px" }}>
              Sacred readings, mystical tools, and spiritual guidance for those who seek deeper truths.
            </p>
            <div style={{ display: "flex", gap: "16px", marginTop: "20px" }}>
              {[Music, PlayCircle, Mail].map((Icon, i) => (
                <a key={i} href="#" style={{ color: "var(--ivory-dim)", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--ivory-dim)")}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "20px" }}>Navigate</p>
            {[["Shop", "/shop"], ["Book a Reading", "/booking"], ["Writings", "/blog"], ["About", "/about"]].map(([label, href]) => (
              <div key={href} style={{ marginBottom: "10px" }}>
                <Link href={href} style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--ivory-dim)")}>
                  {label}
                </Link>
              </div>
            ))}
          </div>

          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "20px" }}>Sessions</p>
            {[["Clarity Reading — ₹1,500", "/booking"], ["Deep Dive — ₹2,800", "/booking"], ["Year Ahead — ₹3,999", "/booking"]].map(([label, href]) => (
              <div key={label} style={{ marginBottom: "10px" }}>
                <Link href={href} style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--ivory-dim)")}>
                  {label}
                </Link>
              </div>
            ))}
          </div>

          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "20px" }}>Stay Connected</p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory-dim)", marginBottom: "16px" }}>Monthly moon readings & exclusive offers.</p>
            <div style={{ display: "flex", gap: "0" }}>
              <input className="input-mystic" type="email" placeholder="your@email.com" style={{ fontSize: "14px", padding: "10px 14px", flex: 1 }} />
              <button className="btn-gold" style={{ padding: "10px 18px", whiteSpace: "nowrap" }}>Join</button>
            </div>
          </div>
        </div>

        <div className="divider-gold" style={{ marginBottom: "24px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", opacity: 0.5 }}>
            © 2025 Arcana Tarot. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            {[["Privacy Policy", "#"], ["Terms", "#"], ["Refund Policy", "#"]].map(([label, href]) => (
              <Link key={label} href={href} style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", opacity: 0.5, textDecoration: "none" }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
