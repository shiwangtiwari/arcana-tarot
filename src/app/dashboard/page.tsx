import Link from "next/link";
import { Star, Package, Calendar, Clock, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  const orders = [
    { id: "ARC-001", items: "Rider-Waite Tarot + Crystal Set", date: "12 May 2025", status: "Delivered", amount: 4498 },
    { id: "ARC-002", items: "Mystic Oracle Deck", date: "28 Apr 2025", status: "Shipped", amount: 1899 },
  ];
  const sessions = [
    { type: "Deep Dive Reading", date: "20 June 2025", time: "4:00 PM", status: "Upcoming" },
    { type: "Clarity Reading", date: "15 Apr 2025", time: "11:00 AM", status: "Completed" },
  ];

  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <div style={{ background: "var(--obsidian-2)", padding: "48px 24px", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "8px" }}>Welcome back</p>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "32px", color: "var(--ivory)", fontWeight: 400 }}>Your Sacred Space</h1>
          </div>
          <Link href="/booking"><button className="btn-gold">Book New Reading</button></Link>
        </div>
      </div>

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", marginBottom: "48px" }}>
          {[
            { num: "2", label: "Orders" },
            { num: "3", label: "Sessions" },
            { num: "1", label: "Upcoming" },
            { num: "4.9★", label: "Your Avg Rating" },
          ].map(({ num, label }) => (
            <div key={label} style={{ background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", padding: "24px", borderRadius: "2px" }}>
              <Star size={18} color="var(--gold)" style={{ marginBottom: "12px", opacity: 0.6 }} />
              <p style={{ fontFamily: "var(--font-display)", fontSize: "32px", color: "var(--gold)", fontWeight: 400 }}>{num}</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ivory-dim)", opacity: 0.6, marginTop: "4px" }}>{label}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--ivory)", fontWeight: 400 }}>Recent Orders</h2>
              <Link href="/shop" style={{ display: "flex", gap: "6px", alignItems: "center", fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none" }}>
                Shop <ArrowRight size={12} />
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {orders.map(o => (
                <div key={o.id} style={{ background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", padding: "20px", borderRadius: "2px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "13px", letterSpacing: "0.08em", color: "var(--gold)" }}>{o.id}</span>
                    <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", padding: "2px 10px", borderRadius: "20px", background: o.status === "Delivered" ? "rgba(28,160,117,0.15)" : "rgba(201,168,76,0.12)", color: o.status === "Delivered" ? "#1DA06A" : "var(--gold)" }}>{o.status}</span>
                  </div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory)", marginBottom: "4px" }}>{o.items}</p>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", opacity: 0.5 }}>{o.date}</span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "15px", color: "var(--gold)" }}>₹{o.amount}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--ivory)", fontWeight: 400 }}>My Sessions</h2>
              <Link href="/booking" style={{ display: "flex", gap: "6px", alignItems: "center", fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", textDecoration: "none" }}>
                Book <ArrowRight size={12} />
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {sessions.map((s, i) => (
                <div key={i} style={{ background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", padding: "20px", borderRadius: "2px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory)" }}>{s.type}</span>
                    <span style={{ fontFamily: "var(--font-ui)", fontSize: "12px", padding: "2px 10px", borderRadius: "20px", background: s.status === "Upcoming" ? "rgba(107,79,160,0.2)" : "rgba(201,168,76,0.1)", color: s.status === "Upcoming" ? "#9B7DD4" : "var(--gold)" }}>{s.status}</span>
                  </div>
                  <p style={{ fontFamily: "var(--font-ui)", fontSize: "13px", color: "var(--ivory-dim)", opacity: 0.6 }}>{s.date} · {s.time} IST</p>
                  {s.status === "Upcoming" && (
                    <button className="btn-ghost" style={{ marginTop: "12px", fontSize: "11px", padding: "6px 16px" }}>Join Session Room</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
