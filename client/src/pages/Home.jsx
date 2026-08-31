import { useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../data/site";
import { MarqueeSection } from "../components/Marquee";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectModal } from "../components/ProjectModal";
import { WalkingHuman } from "../components/WalkingHuman";

const MARQUEE_ROWS = [
  [
    "React 19",
    "Next.js 15",
    "TypeScript",
    "Node.js",
    "Python",
    "Django",
    "FastAPI",
    "Tailwind CSS",
  ],
  ["PostgreSQL", "Redis", "Docker", "AWS", "Supabase", "OpenAI", "Gemini", "LangChain"],
  ["Vercel", "Stripe", "Framer Motion", "Figma", "Framer", "GCP", "Railway", "n8n"],
];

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
];

const WHY = [
  {
    num: "01",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
    title: "Discovery & Strategy",
    desc: "Quick — lean discovery sessions that map your product, market and technical roadmap before a single line of code.",
  },
  {
    num: "02",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 18v3" />
      </svg>
    ),
    title: "UI/UX Design & Prototyping",
    desc: "Wireframes, design systems and clickable prototypes — every screen tested before development starts.",
  },
  {
    num: "03",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14 5-4 14" />
      </svg>
    ),
    title: "Development",
    desc: "Modern stacks, clean code and weekly demos — you see real progress every single week.",
  },
  {
    num: "04",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
    title: "Launch & SEO",
    desc: "Zero-downtime deployment, technical SEO and analytics wired up from day one.",
  },
  {
    num: "05",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="12" rx="2" />
        <path d="M7 20h10" />
        <path d="M12 16v4" />
        <circle cx="8" cy="10" r="1.5" fill="currentColor" stroke="none" />
        <path d="M15.5 10.5h1" />
      </svg>
    ),
    title: "Maintenance & Support",
    desc: "Security updates, backups and priority support — your product stays healthy long after launch.",
  },
  {
    num: "06",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 7 13.5 15.5l-5-5L2 17" />
        <path d="M16 7h6v6" />
      </svg>
    ),
    title: "Growth Roadmaps",
    desc: "Data-backed feature roadmaps that keep your product ahead of competitors and on-brand.",
  },
];

const PROCESS = [
  { n: "01", t: "Discover", d: "Deep-dive into your business, goals and market — so we build the right thing from day one." },
  { n: "02", t: "Design", d: "Wireframes and polished UI that nail your brand — before a single line of code." },
  { n: "03", t: "Develop", d: "Sprint-based building with weekly demos — you see progress every Friday without fail." },
  { n: "04", t: "Launch", d: "Zero-downtime deployment, SEO setup, and analytics wired up from day one." },
  { n: "05", t: "Grow", d: "Ongoing optimization, new features and iteration — we stay long after launch." },
];

const FEATURED = [
  { key: "nova", cat: "Websites", title: "Nova Commerce", desc: "AI-native ecommerce platform · 12 channels unified.", tags: ["Ecommerce", "AI", "Stripe"] },
  { key: "atlas", cat: "AI", title: "Atlas AI", desc: "Autonomous AI sales agent · books meetings 24/7.", tags: ["Gemini", "LLM", "CRM"] },
  { key: "pulse", cat: "UI UX", title: "Pulse Analytics", desc: "Real-time SaaS analytics dashboard.", tags: ["SaaS", "Data Viz", "Design System"] },
  { key: "warehouse", cat: "Agents", title: "Warehouse OS", desc: "Agent-driven inventory OS · 48K SKUs auto-tracked.", tags: ["AI Agents", "Inventory", "Automation"] },
  { key: "customer", cat: "Agents", title: "Auto Reply Customer Agent", desc: "AI support agent · replies every message instantly.", tags: ["AI Agents", "LLM", "Automation"] },
];

const TESTIMONIALS = [
  {
    text: "Moldrivo rebuilt our store and the results speak for themselves — conversion nearly tripled. Their team operates like an in-house product team, not an agency.",
    initials: "JD",
    name: "Jordan Davis",
    role: "CEO, Nova Retail Group",
    gradient: "linear-gradient(135deg, #A7FF3C, #14B8A6)",
  },
  {
    text: "The AI sales agent they built answers our leads in seconds and books real meetings while we sleep. It paid for itself within the first month.",
    initials: "SM",
    name: "Sarah Mitchell",
    role: "COO, Brightline Commerce",
    gradient: "linear-gradient(135deg, #2E8BFF, #6366F1)",
  },
  {
    text: "From the first call to launch, everything was on time and honestly better than expected. This is the team you call when it has to work.",
    initials: "YK",
    name: "Yusuf Karim",
    role: "Founder, Peak Commerce",
    gradient: "linear-gradient(135deg, #A7FF3C, #2E8BFF)",
  },
];

const STATS = [
  { value: "150", suffix: "+", label: "Projects Delivered" },
  { value: "400", suffix: "+", label: "Monthly Leads" },
  { value: "50", suffix: "+", label: "Happy Clients" },
  { value: "4.9", suffix: "/5", label: "Average Rating" },
];

export function HomePage() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-grid" />
          <span className="b1" />
          <span className="b2" />
          <span className="b3" />
          <WalkingHuman />
        </div>
        <div className="hero-float" aria-hidden="true">
          <div className="float-card fc-1">
            <div className="fc-title">AI Agents</div>
            <div className="fc-value">250+ Live</div>
            <div className="fc-bar"><i style={{ width: "92%" }} /></div>
          </div>
          <div className="float-card fc-2">
            <div className="fc-title">Websites</div>
            <div className="fc-value">150+ Shipped</div>
            <div className="fc-bar"><i style={{ width: "86%" }} /></div>
          </div>
          <div className="float-card fc-3">
            <div className="fc-title">Avg. Rating</div>
            <div className="fc-value">4.9 ★</div>
            <div className="fc-bar"><i style={{ width: "98%" }} /></div>
          </div>
          <div className="float-card fc-4">
            <div className="fc-title">Support</div>
            <div className="fc-value">24/7</div>
            <div className="fc-bar"><i style={{ width: "100%" }} /></div>
          </div>
        </div>
        <div className="container">
          <div className="hero-inner">
            <span className="hero-badge">
              <span className="pulse-dot" aria-hidden="true" />
              AI-First Development Studio
            </span>
            <h1 className="hero-title" aria-label="Building Intelligent Digital Experiences">
              <span className="h-word">Building</span>
              <span className="h-word serif-italic grad-text">Intelligent</span>
              <span className="h-word">Digital</span>
              <span className="h-word grad-text">Experiences.</span>
            </h1>
            <p className="hero-sub" data-reveal>
              We build AI-native websites, apps and custom software for founders and fast-moving teams in the US, UK,
              Middle East and beyond.
            </p>
            <div className="hero-ctas" data-reveal>
              <Link to="/contact" className="btn btn-primary">
                Get a Free Quote <span className="btn-arrow">&rarr;</span>
              </Link>
              <Link to="/portfolio" className="btn btn-ghost">
                View Our Work
              </Link>
            </div>
            <div className="hero-stats" data-reveal>
              <div className="hero-stat">
                <b>
                  <span className="counter" data-counter="150">0</span><i>+</i>
                </b>
                <span>Projects Delivered</span>
              </div>
              <div className="hero-stat">
                <b>
                  <span className="counter" data-counter="50">0</span><i>+</i>
                </b>
                <span>Happy Clients</span>
              </div>
              <div className="hero-stat">
                <b>
                  <span className="counter" data-counter="4.9">0</span>
                </b>
                <span>Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <MarqueeSection
        label="Technologies we work with"
        rows={MARQUEE_ROWS}
        fade
        ariaLabel="Technologies we work with"
      />

      {/* SERVICES */}
      <section className="services section-pad">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Services</span>
            <h2 className="section-title">
              Every service, <span className="serif-italic grad-text">one invoice</span>
            </h2>
            <p className="section-sub">
              Pick a single service or combine them — everything is delivered by the same senior team.
            </p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <article key={s.title} className="glass-card service-card" data-reveal data-reveal-delay={String(i + 1)}>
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

      {/* WHY */}
      <section className="why section-pad">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Why Moldrivo</span>
            <h2 className="section-title">
              One team. <span className="serif-italic grad-text">Zero hand-offs.</span>
            </h2>
            <p className="section-sub">
              Strategy, design, development and delivery — handled end-to-end by people who treat your product like
              their own.
            </p>
          </div>
          <div className="feature-grid">
            {WHY.map((f, i) => (
              <div key={f.num} className="glass-card feature-card" data-reveal data-reveal-delay={String(1 + (i % 3))}>
                <span className="feature-num">{f.num}</span>
                <div className="why-icon">{f.icon}</div>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process section-pad">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Our Process</span>
            <h2 className="section-title">
              From idea to launch in <span className="serif-italic grad-text">five steps</span>
            </h2>
          </div>
          <div className="timeline">
            {PROCESS.map((p, i) => (
              <div key={p.n} className="tl-item" data-reveal data-reveal-delay={String(i + 1)}>
                <div className="tl-dot" />
                <span className="tl-phase">{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="work section-pad">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">Featured Work</span>
            <h2 className="section-title">
              Real projects, <span className="serif-italic grad-text">real results</span>
            </h2>
            <p className="section-sub">A few things we've shipped recently.</p>
          </div>
          <div className="projects-grid">
            {FEATURED.map((p, i) => (
              <ProjectCard
                key={p.key}
                image={PROJECTS[p.key]?.image}
                cat={p.cat}
                title={p.title}
                desc={p.desc}
                tags={p.tags}
                delay={String(1 + (i % 3))}
                onOpen={() => PROJECTS[p.key] && setActiveProject(PROJECTS[p.key])}
              />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }} data-reveal>
            <Link to="/portfolio" className="btn btn-primary">
              View Full Portfolio <span className="btn-arrow">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials section-pad">
        <div className="container">
          <div className="section-head center" data-reveal>
            <span className="eyebrow">Testimonials</span>
            <h2 className="section-title">
              Loved by founders, <span className="serif-italic grad-text">trusted by teams</span>
            </h2>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} className="glass-card testi-card" data-reveal data-reveal-delay={String(i + 1)}>
                <div className="testi-stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p className="testi-text">{t.text}</p>
                <div className="testi-author">
                  <div className="testi-avatar" style={{ background: t.gradient }} aria-hidden="true">
                    {t.initials}
                  </div>
                  <div>
                    <b>{t.name}</b>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="stats-band" data-reveal>
        <div className="container">
          <div className="stats-grid">
            {STATS.map((s) => (
              <div key={s.label} className="stat-block">
                <b>
                  <span className="counter" data-counter={s.value} data-suffix={s.suffix}>0</span>
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band" data-reveal>
        <div className="container">
          <div className="cta-inner">
            <h2>
              Have an idea? <span className="serif-italic grad-text">Let's build it.</span>
            </h2>
            <p>Start a project with us — free 30 min consultation, honest advice, zero pressure.</p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn btn-primary">
                Start a Project <span className="btn-arrow">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  );
}