"use client";
import Link from "next/link";
import { ArrowRight, Clock, Star } from "lucide-react";
import { blogPosts } from "@/lib/data";

export default function BlogPage() {
  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <div style={{ background: "var(--obsidian-2)", padding: "64px 24px", textAlign: "center", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>Sacred Knowledge</p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 5vw, 52px)", color: "var(--ivory)", fontWeight: 400 }}>Writings & Teachings</h1>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", color: "var(--ivory-dim)", fontStyle: "italic", marginTop: "16px" }}>Guidance for the seeking soul</p>
      </div>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "64px 24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {blogPosts.map((post, i) => (
            <Link key={post.id} href={`/blog/${post.id}`} style={{ textDecoration: "none" }}>
              <div style={{ padding: "48px 0", borderBottom: "1px solid rgba(201,168,76,0.1)", display: "grid", gridTemplateColumns: "1fr auto", gap: "32px", alignItems: "center", transition: "all 0.2s" }}
                onMouseEnter={e => { const el = e.currentTarget.querySelector(".post-title") as HTMLElement; if(el) el.style.color = "var(--gold)"; }}
                onMouseLeave={e => { const el = e.currentTarget.querySelector(".post-title") as HTMLElement; if(el) el.style.color = "var(--ivory)"; }}>
                <div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "12px" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", opacity: 0.7 }}>{post.category}</span>
                    <span style={{ color: "rgba(201,168,76,0.3)" }}>·</span>
                    <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", opacity: 0.5 }}>{new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                    <span style={{ color: "rgba(201,168,76,0.3)" }}>·</span>
                    <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", display: "flex", alignItems: "center", gap: "4px", opacity: 0.5 }}>
                      <Clock size={11} /> {post.readTime} min
                    </span>
                  </div>
                  <h2 className="post-title" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 3vw, 26px)", color: "var(--ivory)", fontWeight: 400, marginBottom: "12px", lineHeight: 1.3, transition: "color 0.2s" }}>{post.title}</h2>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)", lineHeight: 1.8, fontStyle: "italic" }}>{post.excerpt}</p>
                </div>
                <ArrowRight size={20} color="var(--gold)" style={{ opacity: 0.5, flexShrink: 0 }} />
              </div>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: "64px", padding: "48px", background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: "2px", textAlign: "center" }}>
          <Star size={24} color="var(--gold)" style={{ margin: "0 auto 16px", opacity: 0.5 }} />
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "24px", color: "var(--ivory)", fontWeight: 400, marginBottom: "12px" }}>Receive Moon Readings</h3>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)", marginBottom: "24px", fontStyle: "italic" }}>Monthly insights delivered to your inbox during each new moon.</p>
          <div style={{ display: "flex", gap: "0", maxWidth: "400px", margin: "0 auto" }}>
            <input className="input-mystic" type="email" placeholder="your@email.com" style={{ flex: 1, fontSize: "15px" }} />
            <button className="btn-gold" style={{ padding: "12px 24px", whiteSpace: "nowrap" }}>Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
}
