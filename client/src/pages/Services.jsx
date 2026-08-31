import { Link } from "react-router-dom";

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="8" width="16" height="12" rx="4" />
        <path d="M12 8V4" />
        <circle cx="12" cy="10" r="1.5" fill="currentColor" stroke="none" />
        <path d="M10.5 17h3" />
      </svg>
    ),
    title: "AI Agents & Automation",
    desc: "AI chatbots, agents and automations that sell, support and schedule for you — 24/7, without burnout.",
    feats: ["Chatbots", "AI Models", "Workflows"],
    price: "From $2,500",
    per: "per project",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: "Website Development",
    desc: "Lightning-fast, modern websites built to convert — speed, design and SEO baked in.",
    feats: ["React", "Next.js", "SEO"],
    price: "From $3,000",
    per: "per website",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <circle cx="11" cy="14" r="1" fill="currentColor" stroke="none" />
        <circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: "Web Applications",
    desc: "Custom dashboards, portals and SaaS platforms built to handle real users, real data and real scale.",
    feats: ["SaaS", "Dashboards", "APIs"],
    price: "From $5,000",
    per: "per project",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="7" y="2" width="10" height="16" rx="2" />
        <path d="M12 18v4" />
        <path d="M8 22h8" />
        <circle cx="12" cy="13" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: "Mobile App Development",
    desc: "iOS, Android and PWA apps that feel native — offline-first and built for growth.",
    feats: ["iOS", "Android", "PWA", "App Store"],
    price: "From $8,000",
    per: "per app",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    ),
    title: "UI/UX Design",
    desc: "Interfaces your users will actually love — from wireframes to conversion-focused design systems.",
    feats: ["Design Systems", "Prototyping", "Branding"],
    price: "From $2,000",
    per: "per project",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l1.9 5.8H20l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8L4 8.8h6.1z" />
      </svg>
    ),
    title: "Brand Identity",
    desc: "Logos, visual language and guidelines that make you look established from day one.",
    feats: ["Logo", "Guidelines", "Social Kit"],
    price: "From $1,500",
    per: "per identity",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
      </svg>
    ),
    title: "AI Integration",
    desc: "Add intelligence to existing tools — AI search, document Q&A and smart automation on your current stack.",
    feats: ["RAG", "Vector DBs", "LLMs"],
    price: "From $4,000",
    per: "per project",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
    title: "Automation & Workflows",
    desc: "Kill the busywork — connect your tools, trigger actions and let repetitive tasks run themselves.",
    feats: ["n8n", "Zapier", "Make"],
    price: "From $1,500",
    per: "per workflow",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>
    ),
    title: "E-commerce Solutions",
    desc: "Custom stores with one-click checkout — designed to convert and built to scale.",
    feats: ["Shopify", "WooCommerce", "Stripe"],
    price: "From $4,000",
    per: "per store",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2 2 7l10 5 10-5-10-5z" />
        <path d="m2 17 10 5 10-5" />
        <path d="m2 12 10 5 10-5" />
      </svg>
    ),
    title: "SaaS MVP Development",
    desc: "Get your SaaS from idea to users in weeks — not months, with a production-ready MVP.",
    feats: ["Auth", "Payments", "Admin"],
    price: "From $7,000",
    per: "per MVP",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <circle cx="12" cy="8" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: "Maintenance & Support",
    desc: "Security patches, updates and priority support — your product stays healthy after launch.",
    feats: ["Monitoring", "Updates", "Priority Support"],
    price: "From $500",
    per: "per month",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 7 13.5 15.5l-5-5L2 17" />
        <path d="M16 7h6v6" />
      </svg>
    ),
    title: "SEO & Performance",
    desc: "Technical SEO, Core Web Vitals and speed — built to rank and load in under a second.",
    feats: ["Lighthouse", "Rankings", "Speed"],
    price: "From $800",
    per: "per site",
  },
];

export function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-blob b1" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">Services</span>
            <h1>
              What we do<span className="serif-italic grad-text"> &amp; how.</span>
            </h1>
            <p>From AI agents to full-scale SaaS platforms — one team, every skill, zero hand-offs.</p>
          </div>
        </div>
      </section>

      <section className="services section-pad">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Full-stack capability</span>
            <h2 className="section-title">
              Every service, <span className="serif-italic grad-text">one invoice</span>
            </h2>
            <p className="section-sub">
              Pick a single service or combine them — everything is delivered by the same senior team.
            </p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <article key={s.title} className="glass-card service-card" data-reveal data-reveal-delay={String(1 + (i % 3))}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-feats">
                  {s.feats.map((f) => (
                    <span key={f}>{f}</span>
                  ))}
                </div>
                <div className="service-meta">
                  <div className="price">
                    {s.price}
                    <small>{s.per}</small>
                  </div>
                  <Link to="/contact" className="link-arrow">
                    Get a quote
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band" data-reveal>
        <div className="container">
          <div className="cta-inner">
            <h2>
              Not sure where to start? <span className="serif-italic grad-text">Let&apos;s talk.</span>
            </h2>
            <p>Tell us what you&apos;re building — we&apos;ll recommend the shortest path to launch.</p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn btn-primary">
                Get Free Consultation <span className="btn-arrow">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}