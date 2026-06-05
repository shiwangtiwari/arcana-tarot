"use client";
import { useState } from "react";
import { Star, Calendar, Clock, CheckCircle } from "lucide-react";
import { sessionTypes } from "@/lib/data";

const TIMES = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "7:00 PM", "8:00 PM"];
const DAYS = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(); d.setDate(d.getDate() + i + 1);
  return { date: d.toISOString().split("T")[0], label: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) };
});

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", question: "" });
  const [booked, setBooked] = useState(false);

  const session = sessionTypes.find(s => s.id === selectedType);

  const handleConfirm = () => {
    if (!form.name || !form.email) return;
    setBooked(true);
  };

  if (booked) return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px" }}>
      <div style={{ textAlign: "center", maxWidth: "500px" }}>
        <div style={{ animation: "orbGlow 4s ease-in-out infinite", display: "inline-block", borderRadius: "50%", padding: "20px", marginBottom: "24px" }}>
          <CheckCircle size={56} color="var(--gold)" />
        </div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "36px", color: "var(--ivory)", fontWeight: 400, marginBottom: "16px" }}>Booking Confirmed</h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", color: "var(--ivory-dim)", lineHeight: 1.8, fontStyle: "italic", marginBottom: "8px" }}>
          A confirmation has been sent to <strong style={{ color: "var(--gold)" }}>{form.email}</strong>
        </p>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "17px", color: "var(--ivory-dim)", marginBottom: "32px" }}>
          {session?.name} · {selectedDay} · {selectedTime}
        </p>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", color: "var(--ivory-dim)", fontStyle: "italic", opacity: 0.7 }}>
          The cards are already calling your name. See you soon.
        </p>
      </div>
    </div>
  );

  return (
    <div style={{ background: "var(--obsidian)", minHeight: "100vh", paddingTop: "72px" }}>
      <div style={{ background: "var(--obsidian-2)", padding: "64px 24px", textAlign: "center", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "12px" }}>Live 1:1 Session</p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px, 5vw, 48px)", color: "var(--ivory)", fontWeight: 400 }}>Book a Reading</h1>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "28px" }}>
          {["Choose Session", "Pick Time", "Your Details"].map((label, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: "12px", background: step > i + 1 ? "var(--gold)" : step === i + 1 ? "transparent" : "transparent", border: `1px solid ${step >= i + 1 ? "var(--gold)" : "rgba(201,168,76,0.3)"}`, color: step > i + 1 ? "var(--obsidian)" : step === i + 1 ? "var(--gold)" : "var(--ivory-dim)" }}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span style={{ fontFamily: "var(--font-display)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: step >= i + 1 ? "var(--gold)" : "var(--ivory-dim)", opacity: step >= i + 1 ? 1 : 0.4 }}>{label}</span>
              {i < 2 && <div style={{ width: "32px", height: "1px", background: "rgba(201,168,76,0.3)" }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "60px 24px" }}>
        {step === 1 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "24px", color: "var(--ivory)", fontWeight: 400, marginBottom: "32px", textAlign: "center" }}>Choose Your Session</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {sessionTypes.map(s => (
                <div key={s.id} onClick={() => setSelectedType(s.id)} className="card-mystic"
                  style={{ padding: "28px 32px", cursor: "pointer", borderRadius: "2px", border: `1px solid ${selectedType === s.id ? "var(--gold)" : "rgba(201,168,76,0.15)"}`, background: selectedType === s.id ? "rgba(201,168,76,0.05)" : "var(--obsidian-3)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "6px" }}>
                        <Clock size={14} color="var(--gold)" />
                        <span style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gold)" }}>{s.duration} minutes</span>
                      </div>
                      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "20px", color: "var(--ivory)", fontWeight: 400, marginBottom: "6px" }}>{s.name}</h3>
                      <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory-dim)", lineHeight: 1.6 }}>{s.description}</p>
                    </div>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "26px", color: "var(--gold)", flexShrink: 0 }}>₹{s.price}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "32px", textAlign: "center" }}>
              <button className="btn-gold" onClick={() => selectedType && setStep(2)} style={{ opacity: selectedType ? 1 : 0.4 }}>Continue</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "24px", color: "var(--ivory)", fontWeight: 400, marginBottom: "32px", textAlign: "center" }}>Pick a Date & Time</h2>
            <p style={{ fontFamily: "var(--font-display)", fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px" }}>Available Dates</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "40px" }}>
              {DAYS.map(d => (
                <button key={d.date} onClick={() => setSelectedDay(d.date)}
                  style={{ fontFamily: "var(--font-ui)", fontSize: "13px", padding: "10px 14px", cursor: "pointer", transition: "all 0.2s", border: `1px solid ${selectedDay === d.date ? "var(--gold)" : "rgba(201,168,76,0.2)"}`, background: selectedDay === d.date ? "var(--gold)" : "transparent", color: selectedDay === d.date ? "var(--obsidian)" : "var(--ivory-dim)", borderRadius: "2px" }}>
                  {d.label}
                </button>
              ))}
            </div>
            {selectedDay && (
              <>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px" }}>Available Times (IST)</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: "8px", marginBottom: "40px" }}>
                  {TIMES.map(t => (
                    <button key={t} onClick={() => setSelectedTime(t)}
                      style={{ fontFamily: "var(--font-ui)", fontSize: "13px", padding: "12px", cursor: "pointer", transition: "all 0.2s", border: `1px solid ${selectedTime === t ? "var(--gold)" : "rgba(201,168,76,0.2)"}`, background: selectedTime === t ? "var(--gold)" : "transparent", color: selectedTime === t ? "var(--obsidian)" : "var(--ivory-dim)", borderRadius: "2px" }}>
                      {t}
                    </button>
                  ))}
                </div>
              </>
            )}
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button className="btn-ghost" onClick={() => setStep(1)}>Back</button>
              <button className="btn-gold" onClick={() => selectedDay && selectedTime && setStep(3)} style={{ opacity: selectedDay && selectedTime ? 1 : 0.4 }}>Continue</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "24px", color: "var(--ivory)", fontWeight: 400, marginBottom: "32px", textAlign: "center" }}>Your Details</h2>
            <div style={{ background: "var(--obsidian-3)", border: "1px solid rgba(201,168,76,0.15)", padding: "24px", borderRadius: "2px", marginBottom: "32px" }}>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "8px" }}>Booking Summary</p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "17px", color: "var(--ivory)" }}>{session?.name}</p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ivory-dim)" }}>{selectedDay} · {selectedTime}</p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "22px", color: "var(--gold)", marginTop: "8px" }}>₹{session?.price}</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
              {[["Full Name *", "name", "Your name"], ["Email *", "email", "your@email.com"], ["Phone", "phone", "+91 98765 43210"], ["What brings you here? (optional)", "question", "Share your question or intention..."]].map(([label, key, placeholder]) => (
                <div key={key}>
                  <label style={{ fontFamily: "var(--font-display)", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)", display: "block", marginBottom: "8px", opacity: 0.8 }}>{label}</label>
                  {key === "question" ? (
                    <textarea className="input-mystic" placeholder={placeholder} value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} rows={3} style={{ resize: "vertical" }} />
                  ) : (
                    <input className="input-mystic" type={key === "email" ? "email" : "text"} placeholder={placeholder} value={(form as any)[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
                  )}
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--ivory-dim)", opacity: 0.6, marginBottom: "24px", fontStyle: "italic", textAlign: "center" }}>
              Payment will be processed securely via Stripe. A calendar invite will be sent immediately.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button className="btn-ghost" onClick={() => setStep(2)}>Back</button>
              <button className="btn-gold" onClick={handleConfirm} style={{ opacity: form.name && form.email ? 1 : 0.4 }}>Confirm & Pay ₹{session?.price}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
