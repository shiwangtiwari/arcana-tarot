import Link from "next/link";
import { Star } from "lucide-react";

export default function NotFound() {
  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", textAlign: "center", padding: "40px 24px" }}>
      <div style={{ animation: "shimmer 3s ease-in-out infinite", marginBottom: "32px" }}>
        <Star size={48} color="var(--gold)" style={{ opacity: 0.4 }} />
      </div>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "80px", color: "var(--gold)", fontWeight: 400, opacity: 0.3, lineHeight: 1 }}>404</h1>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "28px", color: "var(--ivory)", fontWeight: 400, marginBottom: "16px" }}>The Cards Are Silent</h2>
      <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", color: "var(--ivory-dim)", fontStyle: "italic", marginBottom: "32px" }}>This page has wandered beyond the veil.</p>
      <Link href="/"><button className="btn-gold">Return Home</button></Link>
    </div>
  );
}
