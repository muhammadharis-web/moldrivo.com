export function ProjectCard({ image, cat, title, desc, tags, delay, onOpen }) {
  return (
    <article
      className="glass-card project-card"
      data-reveal
      data-reveal-delay={delay}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      aria-label={`Open case study for ${title}`}
    >
      <div className="project-media">
        <img src={image} alt={`${title} ${cat}`} loading="lazy" width="1600" height="1000" />
        <span className="project-cat">{cat}</span>
        <div className="project-overlay">
          <span className="view-badge">
            View Case Study
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </span>
        </div>
      </div>
      <div className="project-body">
        <h3>{title}</h3>
        <p>{desc}</p>
        <div className="project-tags">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}