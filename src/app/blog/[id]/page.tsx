import Link from "next/link";
import { ArrowLeft, Star, Clock } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { notFound } from "next/navigation";

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = blogPosts.find(p => p.id === params.id);
  if (!post) notFound();

  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <div style={{ background: "var(--obsidian-2)", padding: "64px 24px", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ivory-dim)", textDecoration: "none", marginBottom: "32px" }}>
            <ArrowLeft size={13} /> All Writings
          </Link>
          <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", opacity: 0.7 }}>{post.category}</span>
            <span style={{ color: "rgba(201,168,76,0.3)" }}>·</span>
            <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", display: "flex", gap: "4px", alignItems: "center", opacity: 0.5 }}>
              <Clock size={11} /> {post.readTime} min read
            </span>
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 44px)", color: "var(--ivory)", fontWeight: 400, lineHeight: 1.25 }}>{post.title}</h1>
        </div>
      </div>
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "60px 24px" }}>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "19px", color: "var(--ivory)", lineHeight: 1.9, marginBottom: "28px", fontStyle: "italic", borderLeft: "1px solid rgba(201,168,76,0.4)", paddingLeft: "24px" }}>{post.excerpt}</p>
        {[
          "The tarot speaks a language older than words. Each card is an archetype — a pattern so deeply embedded in human experience that it transcends culture, time, and geography.",
          "When we work with the Major Arcana, we are not predicting the future. We are mapping the inner terrain — the archetypal forces and themes that are alive in the questioner's life at this precise moment.",
          "The Fool begins the journey with radical innocence: boundless potential, zero baggage. By the time we reach The World, that same soul has been through love and loss, illusion and revelation, death and rebirth. The 22 cards are not a road — they are a spiral.",
          "In my practice, I have found that clients often know exactly what a card means before I say a word. The tarot does not tell us what we don't know. It tells us what we already know but haven't let ourselves hear yet.",
        ].map((para, i) => (
          <p key={i} style={{ fontFamily: "var(--font-body)", fontSize: "18px", color: "var(--ivory-dim)", lineHeight: 1.95, marginBottom: "24px" }}>{para}</p>
        ))}
        <div className="divider-gold" style={{ margin: "48px 0" }} />
        <div style={{ textAlign: "center" }}>
          <Star size={24} color="var(--gold)" style={{ margin: "0 auto 16px", opacity: 0.4 }} />
          <p style={{ fontFamily: "var(--font-body)", fontSize: "17px", color: "var(--ivory-dim)", fontStyle: "italic", marginBottom: "24px" }}>Want to explore your own cards?</p>
          <Link href="/booking"><button className="btn-gold">Book a Reading</button></Link>
        </div>
      </div>
    </div>
  );
}
