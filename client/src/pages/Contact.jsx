import { useState } from "react";
import { Link } from "react-router-dom";
import { CONFIG } from "../config";

const SERVICES = [
  "AI Agents & Automation",
  "Website Development",
  "Web Applications",
  "Mobile App Development",
  "UI/UX Design",
  "Brand Identity",
  "Other",
];

const BUDGETS = ["Under $2,500", "$2,500 – $5,000", "$5,000 – $10,000", "$10,000+"];

const FAQ = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope — websites start around $3,000, web apps from $5,000 and AI agents from $2,500. Every project gets a fixed quote before we start, and you'll never see surprise invoices.",
  },
  {
    q: "How long does a typical project take?",
    a: "Most websites ship in 2–4 weeks, web apps in 6–10 weeks, and AI agents in 1–3 weeks. You get a clear timeline up front with weekly demos so you always know where things stand.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes — most of our clients are in the US, UK and Middle East. We work async-friendly hours, communicate in English, and structure calls to fit your timezone.",
  },
  {
    q: "What happens after launch?",
    a: "We don't disappear. Every project includes a care period plus optional maintenance plans covering updates, monitoring and priority support.",
  },
  {
    q: "Can you work with my existing code or tools?",
    a: "Usually, yes. We regularly take over existing builds, integrate with legacy systems and add AI features to products already in production.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes — most projects are split into milestones: 40% to start, then progress payments as milestones are met. Larger builds can be phased across multiple invoices.",
  },
];

const TILES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 5L2 7" />
      </svg>
    ),
    label: "Email us",
    content: <a href={CONFIG.URLS.email}>hello@moldrivo.com</a>,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: "WhatsApp us",
    content: <a href={CONFIG.URLS.whatsapp}>+92 317 557 721</a>,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Location",
    content: <p>Lahore, Pakistan · Working worldwide</p>,
  },
];

export function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company") || "",
      budget: data.get("budget") || "",
      service: data.get("service") || "",
      message: data.get("message"),
    };

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setError(json.error || "Something went wrong — please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error — please try again.");
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="hero-blob b1" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">Contact</span>
            <h1>
              Let&apos;s build <span className="serif-italic grad-text">together.</span>
            </h1>
            <p>Tell us about your project — we reply within a few hours, usually much faster.</p>
          </div>
        </div>
      </section>

      <section className="contact section-pad">
        <div className="container">
          <div className="contact-grid">
            <div className="glass-card form-card" data-reveal>
              <h2 className="section-title" style={{ fontSize: "clamp(26px, 3vw, 34px)" }}>
                Tell us about <span className="serif-italic grad-text">your project</span>
              </h2>
              <p className="section-sub" style={{ marginTop: 10, marginBottom: 32 }}>
                Free consultation, honest advice, zero pressure.
              </p>
              <form noValidate onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="name">Name *</label>
                    <input id="name" name="name" type="text" placeholder="Your name" required autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email *</label>
                    <input id="email" name="email" type="email" placeholder="you@email.com" required autoComplete="email" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" type="text" placeholder="Company name" autoComplete="organization" />
                  </div>
                  <div className="field">
                    <label htmlFor="budget">Budget</label>
                    <select id="budget" name="budget" defaultValue="">
                      <option value="" disabled>
                        Select budget
                      </option>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="service">What do you need?</label>
                  <select id="service" name="service" defaultValue="">
                    <option value="" disabled>
                      Select a service
                    </option>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="message">Project details *</label>
                  <textarea id="message" name="message" placeholder="What are you building?" required />
                </div>
                <button type="submit" className="btn btn-primary btn-block" disabled={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
                <p className="form-note">
                  We&apos;ll only use your details to reply — never for spam. Privacy matters to us, too.
                </p>
                {error && (
                  <p className="form-note" style={{ color: "#ef4444", marginTop: 12 }}>
                    {error}
                  </p>
                )}
                {status === "success" && (
                  <div className="form-success show" role="status">
                    Thanks — message received! We&apos;ll get back to you within a few hours.
                  </div>
                )}
              </form>
            </div>

            <div data-reveal="right">
              <h3 style={{ fontSize: 24, marginBottom: 26 }}>Other ways to reach us</h3>
              <div className="contact-info">
                {TILES.map((t) => (
                  <div key={t.label} className="glass-card contact-tile">
                    <div className="ct-icon">{t.icon}</div>
                    <div>
                      <b>{t.label}</b>
                      {t.content}
                    </div>
                  </div>
                ))}
                <a
                  href={CONFIG.URLS.booking}
                  target="_blank"
                  rel="noopener"
                  className="glass-card contact-tile"
                  style={{ textDecoration: "none" }}
                >
                  <div className="ct-icon" style={{ background: "var(--accent-soft)" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#A7FF3C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                  </div>
                  <div>
                    <b style={{ color: "var(--accent)" }}>Prefer to talk?</b>
                    <p>Book a free 30-minute consultation — no sales pitch, just honest answers.</p>
                    <span className="btn btn-sm btn-accent" style={{ marginTop: 12 }}>
                      Book a Call &rarr;
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="faq section-pad" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">
              Questions, <span className="serif-italic grad-text">answered</span>
            </h2>
            <p className="section-sub">Everything you might want to know before working with us.</p>
          </div>
          <div className="faq-list">
            {FAQ.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={`faq-item${open ? " open" : ""}`} data-reveal data-reveal-delay={String(1 + (i % 3))}>
                  <button
                    type="button"
                    className="faq-q"
                    style={{ background: "none", border: "none", cursor: "pointer" }}
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                  >
                    {f.q}
                    <span className="faq-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <div className="faq-a" style={open ? { maxHeight: 400 } : undefined}>
                    <p>{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-band" data-reveal>
        <div className="container">
          <div className="cta-inner">
            <h2>
              Ready when you are. <span className="serif-italic grad-text">Let&apos;s talk.</span>
            </h2>
            <p>One conversation is all it takes to see if we&apos;re the right fit.</p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn btn-primary">
                Start a Project <span className="btn-arrow">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}