import Link from "next/link";
import { Star, ArrowRight, Play, Sparkles } from "lucide-react";
import { products, testimonials, sessionTypes, formatPrice } from "@/lib/data";

export default function HomePage() {
  const featured = products.slice(0, 3);

  return (
    <div style={{ background: "var(--obsidian)" }}>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(107,79,160,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "20%", left: "10%", width: "1px", height: "120px", background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.4), transparent)", transform: "rotate(15deg)" }} />
        <div style={{ position: "absolute", top: "30%", right: "12%", width: "1px", height: "80px", background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.3), transparent)", transform: "rotate(-20deg)" }} />

        <div style={{ animation: "fadeUp 0.8s ease forwards" }}>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "32px", opacity: 0.8 }}>
            ✦ &nbsp; Sacred Tarot Readings &nbsp; ✦
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 8vw, 88px)", fontWeight: 400, lineHeight: 1.1, letterSpacing: "0.03em", color: "var(--ivory)", marginBottom: "12px" }}>
            The Cards
          </h1>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 8vw, 88px)", fontWeight: 400, lineHeight: 1.1, letterSpacing: "0.03em", color: "var(--gold)", marginBottom: "32px", fontStyle: "italic" }}>
            Already Know
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(18px, 2.5vw, 22px)", color: "var(--ivory-dim)", maxWidth: "560px", margin: "0 auto 48px", lineHeight: 1.8, fontStyle: "italic" }}>
            Every question you carry has an answer waiting in the sacred language of the tarot. Let us find it together.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/booking">
              <button className="btn-gold" style={{ fontSize: "12px" }}>Book a Live Reading</button>
            </Link>
            <Link href="/shop">
              <button className="btn-ghost">Explore the Shop</button>
            </Link>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", animation: "shimmer 3s ease-in-out infinite" }}>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(180deg, transparent, var(--gold))" }} />
          <Star size={10} color="var(--gold)" fill="var(--gold)" />
        </div>
      </section>

      {/* SESSIONS */}
      <section style={{ padding: "100px 24px", background: "var(--obsidian-2)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "16px" }}>Live 1:1 Sessions</p>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 5vw, 48px)", color: "var(--ivory)", fontWeight: 400 }}>Choose Your Reading</h2>
            <div className="divider-gold" style={{ width: "80px", margin: "24px auto 0" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {sessionTypes.map((s, i) => (
              <div key={s.id} className="card-mystic" style={{ padding: "40px 32px", position: "relative", borderRadius: "2px" }}>
                {i === 1 && <div style={{ position: "absolute", top: "-1px", left: "50%", transform: "translateX(-50%)", background: "var(--gold)", color: "var(--obsidian)", fontFamily: "var(--font-display)", fontSize: "9px", letterSpacing: "0.15em", padding: "4px 16px" }}>MOST POPULAR</div>}
                <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>{s.duration} min</p>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "22px", color: "var(--ivory)", marginBottom: "12px", fontWeight: 400 }}>{s.name}</h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)", marginBottom: "24px", lineHeight: 1.7 }}>{s.description}</p>
                <ul style={{ listStyle: "none", marginBottom: "32px" }}>
                  {s.includes.map(item => (
                    <li key={item} style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory-dim)", marginBottom: "8px", display: "flex", gap: "10px", alignItems: "flex-start" }}>
                      <Star size={10} color="var(--gold)" fill="var(--gold)" style={{ marginTop: "6px", flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "28px", color: "var(--gold)" }}>{formatPrice(s.price * 100)}</span>
                  <Link href="/booking"><button className="btn-gold" style={{ padding: "10px 20px", fontSize: "11px" }}>Book Now</button></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHOP PREVIEW */}
      <section style={{ padding: "100px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>Sacred Tools</p>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 40px)", color: "var(--ivory)", fontWeight: 400 }}>Featured Products</h2>
            </div>
            <Link href="/shop" style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none" }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
            {featured.map(p => (
              <Link key={p.id} href={`/product/${p.slug}`} style={{ textDecoration: "none" }}>
                <div className="card-mystic" style={{ borderRadius: "2px", overflow: "hidden" }}>
                  <div style={{ height: "280px", background: "var(--obsidian-4)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                    <div style={{ width: "120px", height: "180px", background: "linear-gradient(135deg, var(--obsidian-3), var(--obsidian-4))", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", animation: "float 4s ease-in-out infinite" }}>
                      <Star size={32} color="var(--gold)" style={{ opacity: 0.5 }} />
                    </div>
                    {p.tag && <div style={{ position: "absolute", top: "16px", left: "16px", background: "var(--gold)", color: "var(--obsidian)", fontFamily: "var(--font-display)", fontSize: "9px", letterSpacing: "0.12em", padding: "4px 10px" }}>{p.tag}</div>}
                  </div>
                  <div style={{ padding: "24px" }}>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "6px", opacity: 0.7 }}>{p.category}</p>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "18px", color: "var(--ivory)", marginBottom: "8px", fontWeight: 400 }}>{p.name}</h3>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory-dim)", marginBottom: "16px", lineHeight: 1.6 }}>{p.description}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", gap: "8px", alignItems: "baseline" }}>
                        <span style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--gold)" }}>₹{p.price}</span>
                        {p.originalPrice && <span style={{ fontFamily: "var(--font-ui)", fontSize: "13px", color: "var(--ivory-dim)", textDecoration: "line-through", opacity: 0.5 }}>₹{p.originalPrice}</span>}
                      </div>
                      <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        <Star size={12} color="var(--gold)" fill="var(--gold)" />
                        <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)" }}>{p.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "100px 24px", background: "var(--obsidian-2)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "16px" }}>Sacred Words</p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 4vw, 40px)", color: "var(--ivory)", fontWeight: 400, marginBottom: "64px" }}>What Seekers Say</h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {testimonials.map((t, i) => (
              <div key={i} className="card-mystic" style={{ padding: "32px", borderRadius: "2px", textAlign: "left" }}>
                <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                  {Array(t.stars).fill(0).map((_, j) => <Star key={j} size={12} color="var(--gold)" fill="var(--gold)" />)}
                </div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "17px", color: "var(--ivory)", lineHeight: 1.8, fontStyle: "italic", marginBottom: "20px" }}>"{t.text}"</p>
                <div>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "13px", color: "var(--gold)", letterSpacing: "0.08em" }}>{t.name}</p>
                  <p style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", opacity: 0.6, marginTop: "2px" }}>{t.location} · {t.session}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "100px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(107,79,160,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
        <Sparkles size={32} color="var(--gold)" style={{ margin: "0 auto 24px", opacity: 0.6 }} />
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 5vw, 56px)", color: "var(--ivory)", fontWeight: 400, marginBottom: "16px" }}>
          Your Path Is Waiting
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "19px", color: "var(--ivory-dim)", marginBottom: "40px", fontStyle: "italic" }}>
          The cards have something to tell you.
        </p>
        <Link href="/booking">
          <button className="btn-gold" style={{ fontSize: "13px", padding: "16px 48px" }}>Begin Your Reading</button>
        </Link>
      </section>
    </div>
  );
}
