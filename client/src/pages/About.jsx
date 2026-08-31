import { Link } from "react-router-dom";

const VALUES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.5 12H22L12 22v-5.5" />
        <path d="M6.5 12H2L12 2v5.5" />
      </svg>
    ),
    title: "Craft",
    desc: "We sweat the details others skip — motion, spacing, copy, edge cases. It all adds up to feeling premium.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v4" />
        <path d="M12 18v4" />
        <path d="M4.9 4.9l2.8 2.8" />
        <path d="M16.3 16.3l2.8 2.8" />
        <path d="M2 12h4" />
        <path d="M18 12h4" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: "Ownership",
    desc: "Your product is our product. We care about uptime, retention and revenue — not just hand-offs.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
    title: "Speed",
    desc: "Weekly demos, fast feedback loops and tight sprints. You'll never wonder what we've been doing.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    title: "Transparency",
    desc: "Open pricing, honest timelines and candid advice — even when it means recommending less work.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="8" width="16" height="12" rx="4" />
        <path d="M12 8V4" />
        <circle cx="12" cy="10" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: "AI-First",
    desc: "We treat AI as a default ingredient — in the product, the process and the roadmap.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
    title: "Partnership",
    desc: "We build for the long run — follow-up fixes, iterations and ideas long after launch day.",
  },
];

const MILES = [
  { phase: "2018", t: "The Beginning", d: "Started as a freelance web team — small projects, big standards." },
  { phase: "2020", t: "The Agency", d: "Formalized into an agency serving clients across the US and UK." },
  { phase: "2022", t: "The AI Pivot", d: "Doubled down on AI — agents, automation and LLM-powered products." },
  { phase: "2024", t: "The AI-First Studio", d: "Rebranded as an AI-first development studio under the Moldrivo name." },
  { phase: "2026", t: "Global Studio", d: "Serving founders and fast-moving teams in the US, UK, Middle East and beyond." },
];

const ACHIEVEMENTS = [
  { value: "150", suffix: "+", label: "Projects Delivered" },
  { value: "50", suffix: "+", label: "Happy Clients" },
  { value: "8", suffix: "+", label: "Years Building" },
  { value: "98", suffix: "%", label: "Client Retention" },
];

const STATS = [
  { value: "150", suffix: "+", label: "Projects Delivered" },
  { value: "50", suffix: "+", label: "Happy Clients" },
  { value: "4.9", suffix: "/5", label: "Average Rating" },
  { value: "24", suffix: "/7", label: "Support" },
];

export function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-blob b1" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">About Us</span>
            <h1>
              Turning bold ideas into <span className="serif-italic grad-text">products.</span>
            </h1>
            <p>
              We&apos;re a small senior team of engineers, designers and AI specialists — obsessed with shipping
              things that work.
            </p>
          </div>
        </div>
      </section>

      <section className="about section-pad">
        <div className="container">
          <div className="mission-cards">
            <div className="glass-card mission-card" data-reveal>
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <h3>Our Mission</h3>
              <p>
                To make world-class product development accessible — senior-level craft, AI-powered delivery and
                honest pricing for builders who ship.
              </p>
            </div>
            <div className="glass-card mission-card" data-reveal data-reveal-delay="1">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>Our Vision</h3>
              <p>
                A future where every ambitious company — regardless of size — can build like a big enterprise and move
                like a startup.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="values section-pad" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Our Values</span>
            <h2 className="section-title">
              The principles we build <span className="serif-italic grad-text">by</span>
            </h2>
          </div>
          <div className="mission-cards">
            {VALUES.map((v, i) => (
              <div key={v.title} className="glass-card mission-card" data-reveal data-reveal-delay={String(1 + (i % 3))}>
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p style={{ color: "var(--text-2)", fontSize: 14.5 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="journey section-pad">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Our Journey</span>
            <h2 className="section-title">
              From freelance to <span className="serif-italic grad-text">AI-first studio</span>
            </h2>
          </div>
          <div className="timeline">
            {MILES.map((m, i) => (
              <div key={m.phase} className="tl-item" data-reveal data-reveal-delay={String(i + 1)}>
                <div className="tl-dot" />
                <span className="tl-phase">{m.phase}</span>
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="achievements section-pad" style={{ background: "var(--bg-2)" }}>
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">By the Numbers</span>
            <h2 className="section-title">
              Results we&apos;re <span className="serif-italic grad-text">proud of</span>
            </h2>
          </div>
          <div className="feature-grid">
            {ACHIEVEMENTS.map((a, i) => (
              <div
                key={a.label}
                className="glass-card"
                style={{ padding: "34px 24px", textAlign: "center" }}
                data-reveal
                data-reveal-delay={String(1 + (i % 3))}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(38px, 4vw, 54px)",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                  }}
                >
                  <span className="counter" data-counter={a.value}>
                    0
                  </span>
                  {a.suffix && <i style={{ color: "var(--accent)", fontStyle: "normal" }}>{a.suffix}</i>}
                </div>
                <p style={{ marginTop: 12, color: "var(--text-2)", fontSize: 14 }}>{a.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band" data-reveal>
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s) => (
              <div key={s.label} className="stat-block">
                <b>
                  <span className="counter" data-counter={s.value} data-suffix={s.suffix}>
                    0
                  </span>
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" data-reveal>
        <div className="container">
          <div className="cta-inner">
            <h2>
              Like what you see? <span className="serif-italic grad-text">Let&apos;s talk.</span>
            </h2>
            <p>Tell us what you&apos;re building — we&apos;ll tell you the honest way to build it.</p>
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