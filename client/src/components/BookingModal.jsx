import { useEffect, useState } from "react";
import { useBooking } from "../context/BookingContext";

const STYLES = `
  #booking-overlay{position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;
    background:rgba(0,0,0,.6);backdrop-filter:blur(4px);padding:20px;font-family:'Inter',system-ui,sans-serif}
  #booking-overlay.open{display:flex}
  .booking-card{width:min(440px,100%);background:var(--surface,#161B22);border:1px solid var(--border,rgba(255,255,255,.08));
    border-radius:18px;padding:28px;color:var(--text,#E6EAF2);box-shadow:0 30px 80px rgba(0,0,0,.5)}
  .booking-card h2{margin:0 0 4px;font-size:20px}
  .booking-card p.sub{margin:0 0 20px;color:var(--text-dim,#9AA4B2);font-size:13px}
  .booking-card label{display:block;font-size:12px;color:var(--text-dim,#9AA4B2);margin:14px 0 6px}
  .booking-card input,.booking-card textarea{width:100%;padding:11px 12px;border-radius:10px;
    border:1px solid var(--border,rgba(255,255,255,.08));background:var(--bg-2,#111827);color:var(--text,#E6EAF2);font-size:14px;font-family:inherit}
  .booking-card input:focus,.booking-card textarea:focus{outline:none;border-color:var(--primary,#2E8BFF)}
  .booking-card .row{display:flex;gap:12px}.booking-card .row>div{flex:1}
  .booking-card .actions{display:flex;gap:10px;margin-top:22px}
  .booking-card button{flex:1;padding:11px;border-radius:10px;border:1px solid var(--border,rgba(255,255,255,.08));
    background:var(--bg-2,#111827);color:var(--text,#E6EAF2);cursor:pointer;font-size:14px;font-family:inherit}
  .booking-card button.primary{background:var(--primary,#2E8BFF);border-color:var(--primary,#2E8BFF);color:#fff;font-weight:600}
  .booking-card .msg{font-size:13px;margin-top:14px;min-height:16px}
  .booking-card .msg.ok{color:#A7FF3C}.booking-card .msg.err{color:#ff6b6b}
  .booking-card .close{position:absolute;top:14px;right:16px;background:none;border:none;color:var(--text-dim,#9AA4B2);font-size:22px;cursor:pointer}
  .booking-card{position:relative}
`;

const EMPTY = { name: "", email: "", date: "", time: "", notes: "" };

export function BookingModal() {
  const { open, closeBooking } = useBooking();
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });
    setSending(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Request failed");
      setMsg({ type: "ok", text: "✓ Meeting requested! We'll email you to confirm." });
      setForm(EMPTY);
      setTimeout(closeBooking, 2500);
    } catch (err) {
      setMsg({ type: "err", text: err.message || "Something went wrong. Try again." });
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      id="booking-overlay"
      className="open"
      onClick={(e) => { if (e.target.id === "booking-overlay") closeBooking(); }}
    >
      <style>{STYLES}</style>
      <div className="booking-card">
        <button className="close" aria-label="Close" onClick={closeBooking}>&times;</button>
        <h2>Book a Free Consultation</h2>
        <p className="sub">Pick a date &amp; time — we'll confirm by email.</p>
        <form id="booking-form" onSubmit={onSubmit}>
          <label htmlFor="bk-name">Name</label>
          <input id="bk-name" type="text" required value={form.name} onChange={set("name")} />
          <label htmlFor="bk-email">Email</label>
          <input id="bk-email" type="email" required value={form.email} onChange={set("email")} />
          <div className="row">
            <div>
              <label htmlFor="bk-date">Date</label>
              <input id="bk-date" type="date" required value={form.date} onChange={set("date")} />
            </div>
            <div>
              <label htmlFor="bk-time">Time</label>
              <input id="bk-time" type="time" required value={form.time} onChange={set("time")} />
            </div>
          </div>
          <label htmlFor="bk-notes">Notes (optional)</label>
          <textarea id="bk-notes" rows="3" value={form.notes} onChange={set("notes")}></textarea>
          <div className="actions">
            <button type="button" className="cancel" onClick={closeBooking}>Cancel</button>
            <button type="submit" className="primary" disabled={sending}>
              {sending ? "Sending…" : "Request Meeting"}
            </button>
          </div>
          <div className={`msg${msg.type ? ` ${msg.type}` : ""}`}>{msg.text}</div>
        </form>
      </div>
    </div>
  );
}