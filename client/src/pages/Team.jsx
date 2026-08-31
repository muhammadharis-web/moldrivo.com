const TEAM = [
  {
    img: "/Assets/img/haris.png",
    name: "Muhammad Haris",
    alt: "Muhammad Haris — Creative Director",
    role: "Creative Director",
    bio: "Founder & Creative Director — turning complex problems into simple, beautiful experiences since 2018.",
    skills: ["AI", "UI/UX", "Strategy"],
    exp: "5+ Years Experience",
    portfolio: "https://muhammad-haris-bjzaswyoe-haris-4edc.vercel.app",
  },
  {
    img: "/Assets/img/team-2.svg",
    name: "Moiz Ahmed",
    alt: "Moiz Ahmed — Full-Stack Engineer",
    role: "Full-Stack Engineer",
    bio: "Backend and infrastructure lead — ships fast, secure and scalable systems on modern stacks.",
    skills: ["Node.js", "Python", "Cloud"],
    exp: "4+ Years Experience",
  },
  {
    img: "/Assets/img/team-3.svg",
    name: "Afan Khan",
    alt: "Afan Khan — AI Engineer",
    role: "AI Engineer",
    bio: "Builds the agents and automations that do the heavy lifting — LLMs, RAG and everything in between.",
    skills: ["LLMs", "AI Agents", "Workflows"],
    exp: "6+ AI Agents Shipped",
  },
];

const CLOCK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

export function TeamPage() {
  return (
    <>
      <section className="page-hero">
        <div className="hero-blob b1" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">Our Team</span>
            <h1>
              Meet the <span className="serif-italic grad-text">team.</span>
            </h1>
            <p>The small, senior crew behind the work.</p>
          </div>
        </div>
      </section>

      <section className="team section-pad">
        <div className="container">
          <div className="team-grid">
            {TEAM.map((m, i) => (
              <article key={m.name} className="glass-card team-card" data-reveal data-reveal-delay={String(i + 1)}>
                <div className="team-photo">
                  <img src={m.img} alt={m.alt} loading="lazy" />
                  {m.portfolio && (
                    <a
                      className="team-portfolio-btn"
                      href={m.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${m.name} — View Portfolio`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Portfolio
                    </a>
                  )}
                </div>
                <div className="team-body">
                  <h3>{m.name}</h3>
                  <span className="role">{m.role}</span>
                  <p className="bio">{m.bio}</p>
                  <div className="team-skills">
                    {m.skills.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="team-exp">
                    {CLOCK}
                    {m.exp}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}