import { useState } from "react";
import { Link } from "react-router-dom";

async function postJSON(url, data) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(payload.error || "Request failed");
  return payload;
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [btnText, setBtnText] = useState("Join");
  const [disabled, setDisabled] = useState(false);

  const onSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDisabled(true);
    setBtnText("Joining…");
    try {
      await postJSON("/api/newsletter", { email });
      setEmail("");
      setBtnText("✓ Subscribed");
      setTimeout(() => { setBtnText("Join"); setDisabled(false); }, 2500);
    } catch (err) {
      setBtnText("Try again");
      setDisabled(false);
      setTimeout(() => setBtnText("Join"), 2500);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand"><img src="/Assets/moldrivo-logo.jpg" alt="Moldrivo logo" /><span>Moldrivo<small>Software Agency</small></span></Link>
            <p>An AI-first studio building intelligent digital experiences — from AI agents to full-scale products. Strategy, design and delivery, one senior team.</p>
            <div className="socials" style={{ marginTop: 20 }}>
              <a href="https://github.com/moldrivo" target="_blank" rel="noopener" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg></a>
              <a href="https://www.linkedin.com/company/moldrivo" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0zM.5 8h4.9V24H.5zM8.2 8h4.7v2.2h.07c.66-1.2 2.27-2.47 4.67-2.47 5 0 5.9 3.3 5.9 7.6V24h-4.9v-7.5c0-1.8-.03-4.1-2.5-4.1-2.5 0-2.9 1.96-2.9 4V24H8.2z"/></svg></a>
              <a href="mailto:moldrivoai123@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 6 10-6"/></svg></a>
              <a href="https://wa.me/92317255721" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 0 0-10.36 18L0 24l6.2-1.6A12 12 0 1 0 12 0zm6.6 17.3c-.28.8-1.6 1.5-2.6 1.65-.7.1-1.6.16-4.6-1-3.8-1.45-6.2-5.2-6.4-5.45-.2-.25-1.5-2-1.5-3.85s.95-2.72 1.28-3.1c.33-.37.72-.46.96-.46h.7c.22 0 .52-.08.8.62.3.7 1 2.4 1.08 2.57.09.18.15.4.03.63-.12.23-.18.37-.36.57-.18.2-.38.44-.54.59-.18.18-.37.38-.16.75.2.37.9 1.5 1.95 2.43 1.34 1.2 2.47 1.56 2.82 1.74.35.18.55.15.76-.09.2-.24.87-1 1.1-1.36.23-.35.46-.29.78-.18.32.12 2.04.96 2.39 1.14.35.18.58.26.67.4.08.14.08.8-.2 1.63z"/></svg></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/team">Team</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <Link to="/services">AI Agents</Link>
            <Link to="/services">Websites</Link>
            <Link to="/services">Mobile Apps</Link>
            <Link to="/services">UI / UX Design</Link>
          </div>
          <div className="footer-col">
            <h4>Newsletter</h4>
            <p>Product thinking, design trends and AI insights. Monthly, no spam.</p>
            <form className="footer-newsletter" onSubmit={onSubscribe}>
              <label className="sr-only" htmlFor="newsletter-email">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@company.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn btn-primary btn-sm" type="submit" disabled={disabled}>{btnText}</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© <span>{new Date().getFullYear()}</span> Moldrivo. Crafted with precision.</p>
        </div>
      </div>
    </footer>
  );
}