"use client";
import { useState } from "react";
import { BarChart2, Package, Calendar, Users, Star, TrendingUp, ArrowUp, ArrowDown } from "lucide-react";
import { products, sessionTypes } from "@/lib/data";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const tabs = ["overview", "orders", "sessions", "products"];

  const stats = [
    { label: "Total Revenue", value: "₹1,24,800", change: "+18%", up: true, icon: TrendingUp },
    { label: "Orders", value: "84", change: "+12%", up: true, icon: Package },
    { label: "Sessions", value: "47", change: "+6%", up: true, icon: Calendar },
    { label: "Clients", value: "130", change: "+22%", up: true, icon: Users },
  ];

  const recentOrders = [
    { id: "ARC-084", client: "Priya S.", items: "Rider-Waite Tarot", amount: 1499, status: "Shipped", date: "Today" },
    { id: "ARC-083", client: "Arjun M.", items: "Year Ahead Reading", amount: 3999, status: "Completed", date: "Yesterday" },
    { id: "ARC-082", client: "Nisha R.", items: "Crystal Set", amount: 2999, status: "Processing", date: "2 days ago" },
    { id: "ARC-081", client: "Sarah K.", items: "Dark Moon Tarot", amount: 2299, status: "Delivered", date: "3 days ago" },
  ];

  const statusColor = (s: string) => {
    if (s === "Delivered" || s === "Completed") return { bg: "rgba(28,160,117,0.15)", color: "#1DA06A" };
    if (s === "Shipped") return { bg: "rgba(201,168,76,0.12)", color: "var(--gold)" };
    if (s === "Processing") return { bg: "rgba(107,79,160,0.2)", color: "var(--mystic-light)" };
    return { bg: "rgba(201,168,76,0.1)", color: "var(--ivory-dim)" };
  };

  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <div style={{ background: "var(--obsidian-2)", padding: "32px 24px", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "4px" }}>
              <Star size={14} color="var(--gold)" fill="var(--gold)" />
              <span style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold)" }}>Admin Console</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "28px", color: "var(--ivory)", fontWeight: 400 }}>Arcana Dashboard</h1>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", padding: "8px 16px", cursor: "pointer", border: `1px solid ${activeTab === tab ? "var(--gold)" : "rgba(201,168,76,0.2)"}`, background: activeTab === tab ? "var(--gold)" : "transparent", color: activeTab === tab ? "var(--obsidian)" : "var(--ivory-dim)", transition: "all 0.2s" }}>
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "40px" }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", padding: "24px", borderRadius: "2px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                <s.icon size={18} color="var(--gold)" style={{ opacity: 0.6 }} />
                <div style={{ display: "flex", gap: "4px", alignItems: "center", fontSize: "12px", fontFamily: "var(--font-ui)", color: s.up ? "#1DA06A" : "#E24B4A" }}>
                  {s.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />} {s.change}
                </div>
              </div>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "28px", color: "var(--gold)", fontWeight: 400 }}>{s.value}</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ivory-dim)", opacity: 0.5, marginTop: "4px" }}>{s.label}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "32px" }}>
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "18px", color: "var(--ivory)", fontWeight: 400, marginBottom: "20px" }}>Recent Activity</h2>
            <div style={{ background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", borderRadius: "2px", overflow: "hidden" }}>
              <div style={{ padding: "0 20px", borderBottom: "1px solid rgba(201,168,76,0.1)", display: "grid", gridTemplateColumns: "100px 1fr 1fr 80px 100px", gap: "12px", alignItems: "center" }}>
                {["Order", "Client", "Item", "Amount", "Status"].map(h => (
                  <p key={h} style={{ fontFamily: "var(--font-display)", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)", opacity: 0.6, padding: "14px 0" }}>{h}</p>
                ))}
              </div>
              {recentOrders.map(o => {
                const sc = statusColor(o.status);
                return (
                  <div key={o.id} style={{ padding: "16px 20px", borderBottom: "1px solid rgba(201,168,76,0.06)", display: "grid", gridTemplateColumns: "100px 1fr 1fr 80px 100px", gap: "12px", alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", letterSpacing: "0.06em", color: "var(--gold)" }}>{o.id}</span>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory)" }}>{o.client}</span>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--ivory-dim)" }}>{o.items}</span>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "15px", color: "var(--gold)" }}>₹{o.amount}</span>
                    <span style={{ fontFamily: "var(--font-ui)", fontSize: "11px", padding: "3px 10px", borderRadius: "20px", background: sc.bg, color: sc.color, display: "inline-block" }}>{o.status}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "18px", color: "var(--ivory)", fontWeight: 400, marginBottom: "20px" }}>Quick Actions</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[["Add New Product", "package"], ["Schedule Session", "calendar"], ["View All Clients", "users"], ["Export Revenue Report", "bar-chart"]].map(([label]) => (
                <button key={label} className="card-mystic" style={{ padding: "16px 20px", textAlign: "left", cursor: "pointer", borderRadius: "2px", background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", width: "100%", fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory)", transition: "all 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.4)"; (e.currentTarget as HTMLElement).style.color = "var(--gold)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.1)"; (e.currentTarget as HTMLElement).style.color = "var(--ivory)"; }}>
                  {label}
                </button>
              ))}
            </div>

            <div style={{ marginTop: "24px", background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.1)", padding: "20px", borderRadius: "2px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>Upcoming Sessions</p>
              {[{ client: "Priya S.", type: "Deep Dive", time: "Today 4 PM" }, { client: "Ravi K.", type: "Year Ahead", time: "Tomorrow 11 AM" }].map((s, i) => (
                <div key={i} style={{ marginBottom: "12px", paddingBottom: "12px", borderBottom: i < 1 ? "1px solid rgba(201,168,76,0.08)" : "none" }}>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory)" }}>{s.client}</p>
                  <p style={{ fontFamily: "var(--font-ui)", fontSize: "12px", color: "var(--ivory-dim)", opacity: 0.6 }}>{s.type} · {s.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
