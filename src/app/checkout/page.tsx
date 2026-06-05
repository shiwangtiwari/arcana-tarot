"use client";
import { useState } from "react";
import Link from "next/link";
import { Star, ShoppingBag, Trash2, ArrowRight, Lock } from "lucide-react";
import { products } from "@/lib/data";

export default function CheckoutPage() {
  const [items, setItems] = useState([
    { ...products[0], qty: 1 },
    { ...products[3], qty: 1 },
  ]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 2000 ? 0 : 99;
  const total = subtotal + shipping;

  const removeItem = (id: string) => setItems(items.filter(i => i.id !== id));
  const updateQty = (id: string, qty: number) => {
    if (qty < 1) return removeItem(id);
    setItems(items.map(i => i.id === id ? { ...i, qty } : i));
  };

  if (items.length === 0) return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "20px" }}>
      <ShoppingBag size={48} color="var(--gold)" style={{ opacity: 0.3 }} />
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "28px", color: "var(--ivory)", fontWeight: 400 }}>Your cart is empty</h2>
      <Link href="/shop"><button className="btn-gold">Browse the Shop</button></Link>
    </div>
  );

  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "60px 24px" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "36px", color: "var(--ivory)", fontWeight: 400, marginBottom: "48px" }}>Your Cart</h1>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "40px", alignItems: "start" }}>
          <div>
            <div className="divider-gold" style={{ marginBottom: "0" }} />
            {items.map(item => (
              <div key={item.id} style={{ padding: "28px 0", borderBottom: "1px solid rgba(201,168,76,0.1)", display: "flex", gap: "20px", alignItems: "center" }}>
                <div style={{ width: "72px", height: "100px", background: "var(--obsidian-4)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "2px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Star size={20} color="var(--gold)" style={{ opacity: 0.4 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <Link href={`/product/${item.slug}`} style={{ textDecoration: "none" }}>
                    <h3 style={{ fontFamily: "var(--font-display)", fontSize: "18px", color: "var(--ivory)", fontWeight: 400, marginBottom: "4px" }}>{item.name}</h3>
                  </Link>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", opacity: 0.7 }}>{item.category}</p>
                </div>
                <div style={{ display: "flex", border: "1px solid rgba(201,168,76,0.3)", alignItems: "center", height: "36px" }}>
                  <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ background: "none", border: "none", color: "var(--ivory-dim)", cursor: "pointer", padding: "0 12px", fontFamily: "var(--font-ui)", fontSize: "16px" }}>−</button>
                  <span style={{ fontFamily: "var(--font-ui)", fontSize: "14px", color: "var(--ivory)", padding: "0 4px", minWidth: "24px", textAlign: "center" }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ background: "none", border: "none", color: "var(--ivory-dim)", cursor: "pointer", padding: "0 12px", fontFamily: "var(--font-ui)", fontSize: "16px" }}>+</button>
                </div>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--gold)", minWidth: "80px", textAlign: "right" }}>₹{item.price * item.qty}</span>
                <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--ivory-dim)", opacity: 0.4, transition: "opacity 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={e => (e.currentTarget.style.opacity = "0.4")}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <div style={{ background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.15)", padding: "32px", borderRadius: "2px", position: "sticky", top: "88px" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "18px", color: "var(--ivory)", fontWeight: 400, marginBottom: "24px" }}>Order Summary</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)" }}>Subtotal</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory)" }}>₹{subtotal}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)" }}>Shipping</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: shipping === 0 ? "var(--gold)" : "var(--ivory)" }}>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
              </div>
              {shipping === 0 && <p style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--gold)", opacity: 0.7 }}>✦ Free shipping applied</p>}
            </div>
            <div className="divider-gold" style={{ marginBottom: "20px" }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "28px" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "16px", color: "var(--ivory)", letterSpacing: "0.05em" }}>Total</span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "24px", color: "var(--gold)" }}>₹{total}</span>
            </div>
            <div style={{ marginBottom: "16px" }}>
              <input className="input-mystic" type="text" placeholder="Coupon code" style={{ fontSize: "14px", marginBottom: "8px" }} />
            </div>
            <button className="btn-gold" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "12px" }}>
              Proceed to Payment <ArrowRight size={14} />
            </button>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", opacity: 0.5 }}>
              <Lock size={12} color="var(--ivory-dim)" />
              <span style={{ fontFamily: "var(--font-ui)", fontSize: "11px", color: "var(--ivory-dim)" }}>Secured by Stripe · 256-bit SSL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
