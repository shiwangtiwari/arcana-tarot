"use client";
import { useState } from "react";
import Link from "next/link";
import { Star, Search, Filter } from "lucide-react";
import { products, formatPrice } from "@/lib/data";

export default function ShopPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const categories = ["all", "decks", "accessories", "books"];
  const filtered = products.filter(p =>
    (filter === "all" || p.category === filter) &&
    (search === "" || p.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <div style={{ background: "var(--obsidian-2)", padding: "64px 24px", textAlign: "center", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>Sacred Tools</p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 5vw, 52px)", color: "var(--ivory)", fontWeight: 400 }}>The Shop</h1>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ display: "flex", gap: "16px", marginBottom: "40px", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
            <Search size={16} color="var(--ivory-dim)" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", opacity: 0.5 }} />
            <input className="input-mystic" type="text" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: "42px" }} />
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", padding: "8px 16px", cursor: "pointer", transition: "all 0.2s", border: `1px solid ${filter === cat ? "var(--gold)" : "rgba(201,168,76,0.2)"}`, background: filter === cat ? "var(--gold)" : "transparent", color: filter === cat ? "var(--obsidian)" : "var(--ivory-dim)" }}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
          {filtered.map(p => (
            <Link key={p.id} href={`/product/${p.slug}`} style={{ textDecoration: "none" }}>
              <div className="card-mystic" style={{ borderRadius: "2px", overflow: "hidden", opacity: p.inStock ? 1 : 0.6 }}>
                <div style={{ height: "240px", background: "var(--obsidian-4)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                  <div style={{ width: "100px", height: "155px", background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.25)", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center", animation: "float 4s ease-in-out infinite" }}>
                    <Star size={28} color="var(--gold)" style={{ opacity: 0.4 }} />
                  </div>
                  {p.tag && <div style={{ position: "absolute", top: "12px", left: "12px", background: p.inStock ? "var(--gold)" : "var(--obsidian-3)", color: p.inStock ? "var(--obsidian)" : "var(--ivory-dim)", border: p.inStock ? "none" : "1px solid rgba(255,255,255,0.2)", fontFamily: "var(--font-display)", fontSize: "9px", letterSpacing: "0.12em", padding: "3px 10px" }}>{p.tag}</div>}
                </div>
                <div style={{ padding: "20px" }}>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "4px", opacity: 0.7 }}>{p.category}</p>
                  <h3 style={{ fontFamily: "var(--font-display)", fontSize: "17px", color: "var(--ivory)", marginBottom: "6px", fontWeight: 400 }}>{p.name}</h3>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--ivory-dim)", marginBottom: "14px", lineHeight: 1.6 }}>{p.description.slice(0, 80)}...</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: "8px", alignItems: "baseline" }}>
                      <span style={{ fontFamily: "var(--font-display)", fontSize: "19px", color: "var(--gold)" }}>₹{p.price}</span>
                      {p.originalPrice && <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", textDecoration: "line-through", opacity: 0.5 }}>₹{p.originalPrice}</span>}
                    </div>
                    <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                      <Star size={11} color="var(--gold)" fill="var(--gold)" />
                      <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)" }}>{p.rating} ({p.reviews})</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 24px" }}>
            <Star size={32} color="var(--gold)" style={{ margin: "0 auto 16px", opacity: 0.3 }} />
            <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", color: "var(--ivory-dim)", fontStyle: "italic" }}>No products found. Try a different search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
