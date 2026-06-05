"use client";
import { useState } from "react";
import Link from "next/link";
import { Star, ShoppingBag, ArrowLeft, Check } from "lucide-react";
import { products, formatPrice } from "@/lib/data";
import { notFound } from "next/navigation";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find(p => p.slug === params.slug);
  if (!product) notFound();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);
  const related = products.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }}>
        <Link href="/shop" style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ivory-dim)", textDecoration: "none", marginBottom: "40px" }}>
          <ArrowLeft size={14} /> Back to Shop
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>
          <div style={{ height: "500px", background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.15)", borderRadius: "2px", display: "flex", alignItems: "center", justifyContent: "center", animation: "orbGlow 4s ease-in-out infinite" }}>
            <div style={{ width: "160px", height: "240px", background: "var(--obsidian-4)", border: "1px solid rgba(201,168,76,0.3)", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", animation: "float 4s ease-in-out infinite" }}>
              <Star size={48} color="var(--gold)" style={{ opacity: 0.4 }} />
            </div>
          </div>

          <div>
            {product.tag && <div style={{ display: "inline-block", background: "var(--gold)", color: "var(--obsidian)", fontFamily: "var(--font-display)", fontSize: "9px", letterSpacing: "0.15em", padding: "4px 12px", marginBottom: "16px" }}>{product.tag}</div>}
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", opacity: 0.7, marginBottom: "8px" }}>{product.category}</p>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "36px", color: "var(--ivory)", fontWeight: 400, marginBottom: "16px", lineHeight: 1.2 }}>{product.name}</h1>

            <div style={{ display: "flex", gap: "4px", alignItems: "center", marginBottom: "24px" }}>
              {Array(5).fill(0).map((_, i) => <Star key={i} size={14} color="var(--gold)" fill={i < Math.floor(product.rating) ? "var(--gold)" : "none"} />)}
              <span style={{ fontFamily: "var(--font-ui)", fontSize: "13px", color: "var(--ivory-dim)", marginLeft: "8px" }}>{product.rating} · {product.reviews} reviews</span>
            </div>

            <p style={{ fontFamily: "var(--font-body)", fontSize: "17px", color: "var(--ivory-dim)", lineHeight: 1.9, marginBottom: "32px" }}>{product.longDescription}</p>

            <div className="divider-gold" style={{ marginBottom: "28px" }} />

            <div style={{ display: "flex", gap: "16px", alignItems: "baseline", marginBottom: "28px" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "36px", color: "var(--gold)" }}>₹{product.price}</span>
              {product.originalPrice && <span style={{ fontFamily: "var(--font-ui)", fontSize: "16px", color: "var(--ivory-dim)", textDecoration: "line-through", opacity: 0.5 }}>₹{product.originalPrice}</span>}
            </div>

            {!product.inStock ? (
              <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)", fontStyle: "italic" }}>Out of stock — join waitlist below</p>
            ) : (
              <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ display: "flex", border: "1px solid rgba(201,168,76,0.3)", alignItems: "center" }}>
                  <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: "none", border: "none", color: "var(--ivory-dim)", cursor: "pointer", padding: "10px 16px", fontFamily: "var(--font-ui)", fontSize: "18px" }}>−</button>
                  <span style={{ fontFamily: "var(--font-ui)", fontSize: "15px", color: "var(--ivory)", padding: "0 12px", minWidth: "40px", textAlign: "center" }}>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} style={{ background: "none", border: "none", color: "var(--ivory-dim)", cursor: "pointer", padding: "10px 16px", fontFamily: "var(--font-ui)", fontSize: "18px" }}>+</button>
                </div>
                <button className="btn-gold" onClick={handleAdd} style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1 }}>
                  {added ? <><Check size={14} /> Added to Cart</> : <><ShoppingBag size={14} /> Add to Cart</>}
                </button>
              </div>
            )}

            <div style={{ marginTop: "32px", padding: "20px", background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", borderRadius: "2px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>Delivery Info</p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory-dim)", lineHeight: 1.7 }}>
                Ships within 2–3 business days. Free shipping on orders above ₹2,000. Beautifully gift-wrapped by default.
              </p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section style={{ padding: "64px 24px", background: "var(--obsidian-2)", marginTop: "64px", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "24px", color: "var(--ivory)", fontWeight: 400, marginBottom: "32px" }}>You Might Also Like</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" }}>
              {related.map(p => (
                <Link key={p.id} href={`/product/${p.slug}`} style={{ textDecoration: "none" }}>
                  <div className="card-mystic" style={{ padding: "20px", borderRadius: "2px", display: "flex", gap: "16px", alignItems: "center" }}>
                    <div style={{ width: "60px", height: "90px", background: "var(--obsidian-4)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "2px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Star size={18} color="var(--gold)" style={{ opacity: 0.4 }} />
                    </div>
                    <div>
                      <h4 style={{ fontFamily: "var(--font-display)", fontSize: "14px", color: "var(--ivory)", fontWeight: 400, marginBottom: "4px" }}>{p.name}</h4>
                      <span style={{ fontFamily: "var(--font-display)", fontSize: "15px", color: "var(--gold)" }}>₹{p.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
