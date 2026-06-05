"use client";
import { Star, Mail, AtSign } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <section style={{ padding: "100px 24px 80px", background: "var(--obsidian-2)", borderBottom: "1px solid rgba(201,168,76,0.15)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 70% at 80% 50%, rgba(107,79,160,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "20px" }}>The Reader</p>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", color: "var(--ivory)", fontWeight: 400, lineHeight: 1.2, marginBottom: "24px" }}>
              A Guide Through<br /><em style={{ color: "var(--gold)" }}>the Unseen</em>
            </h1>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "19px", color: "var(--ivory-dim)", lineHeight: 1.9, marginBottom: "20px" }}>
              I have been reading the tarot for over a decade, holding space for seekers navigating love, purpose, loss, and transformation.
            </p>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "17px", color: "var(--ivory-dim)", lineHeight: 1.9, opacity: 0.8 }}>
              My approach is grounded, compassionate, and unflinchingly honest. I believe the cards don't predict your future — they illuminate your present so you can shape what comes next.
            </p>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: "320px", height: "420px", background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", animation: "orbGlow 4s ease-in-out infinite", position: "relative" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ width: "80px", height: "80px", borderRadius: "50%", border: "1px solid rgba(201,168,76,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <Star size={32} color="var(--gold)" style={{ opacity: 0.5 }} />
                </div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "13px", letterSpacing: "0.1em", color: "var(--gold)", opacity: 0.6 }}>YOUR PHOTO HERE</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "32px", marginBottom: "80px" }}>
            {[["10+", "Years Reading"], ["500+", "Sessions Given"], ["4.9★", "Average Rating"], ["12", "Countries Served"]].map(([num, label]) => (
              <div key={label} style={{ textAlign: "center", padding: "40px 24px", background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", borderRadius: "2px" }}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "40px", color: "var(--gold)", fontWeight: 400, marginBottom: "8px" }}>{num}</p>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--ivory-dim)", opacity: 0.7 }}>{label}</p>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: "720px", margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "32px", color: "var(--ivory)", fontWeight: 400, marginBottom: "32px", textAlign: "center" }}>My Philosophy</h2>
            {["The tarot is not a crystal ball. It is a mirror — one that reflects the energies, patterns, and choices present in your life at this moment.",
              "Every reading begins with deep listening. Before I lay a single card, I sit with your question, your energy, your intention. The cards respond to that.",
              "I specialize in readings around life transitions: career crossroads, relationship decisions, grief, creative blocks, and spiritual awakening. These are the thresholds where the cards speak most clearly."].map((text, i) => (
              <p key={i} style={{ fontFamily: "var(--font-body)", fontSize: "18px", color: "var(--ivory-dim)", lineHeight: 1.9, marginBottom: "24px", borderLeft: "1px solid rgba(201,168,76,0.3)", paddingLeft: "24px", fontStyle: "italic" }}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 24px", background: "var(--obsidian-2)", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "32px", color: "var(--ivory)", fontWeight: 400, marginBottom: "16px" }}>Get in Touch</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "17px", color: "var(--ivory-dim)", marginBottom: "40px", fontStyle: "italic" }}>Questions, collaborations, or just a hello.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "32px" }}>
            {[["Full Name", "text", "Your name"], ["Email", "email", "your@email.com"], ["Message", "textarea", "How can I help you?"]].map(([label, type, placeholder]) => (
              <div key={label}>
                <label style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", display: "block", marginBottom: "6px", opacity: 0.8, textAlign: "left" }}>{label}</label>
                {type === "textarea" ? <textarea className="input-mystic" placeholder={placeholder} rows={4} style={{ resize: "vertical" }} /> : <input className="input-mystic" type={type} placeholder={placeholder} />}
              </div>
            ))}
          </div>
          <button className="btn-gold" style={{ width: "100%" }}>Send Message</button>
          <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "32px" }}>
            <a href="mailto:hello@arcana.in" style={{ display: "flex", gap: "8px", alignItems: "center", fontFamily: "var(--font-ui)", fontSize: "13px", color: "var(--ivory-dim)", textDecoration: "none" }}>
              <Mail size={16} color="var(--gold)" /> hello@arcana.in
            </a>
            <a href="#" style={{ display: "flex", gap: "8px", alignItems: "center", fontFamily: "var(--font-ui)", fontSize: "13px", color: "var(--ivory-dim)", textDecoration: "none" }}>
              <AtSign size={16} color="var(--gold)" /> @arcana.tarot
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
