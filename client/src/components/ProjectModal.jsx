import { useEffect } from "react";
import { Link } from "react-router-dom";

function splitResult(r) {
  const i = r.indexOf(" ");
  return i === -1 ? [r, ""] : [r.slice(0, i), r.slice(i + 1)];
}

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const canVisit = project.url && project.url !== "#";

  return (
    <div className="project-modal open" role="dialog" aria-modal="true" aria-label={`Case study: ${project.title}`}>
      <div className="modal-backdrop" onClick={onClose}></div>
      <div className="modal-panel">
        <button type="button" className="icon-btn modal-close" onClick={onClose} aria-label="Close case study">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        <div className="modal-media">
          <img src={project.image} alt={project.title} width="1600" height="1000" />
        </div>
        <div className="modal-body">
          <span className="project-cat" style={{ position: "static", display: "inline-block", marginBottom: 14 }}>
            {project.category}
          </span>
          <h3>{project.title}</h3>
          <p style={{ color: "var(--text-2)", fontSize: "15.5px", marginTop: 12 }}>{project.overview}</p>
          <div className="modal-grid">
            <div className="mg">
              <b>Client</b>
              <span>{project.client}</span>
            </div>
            <div className="mg">
              <b>Timeline</b>
              <span>{project.timeline}</span>
            </div>
            <div className="mg">
              <b>Technology</b>
              <span>{project.tech}</span>
            </div>
          </div>
          <div className="modal-section">
            <h4>Challenge</h4>
            <p>{project.challenge}</p>
          </div>
          <div className="modal-section">
            <h4>Solution</h4>
            <p>{project.solution}</p>
          </div>
          <div className="modal-section">
            <h4>Results</h4>
            <div className="modal-results">
              {project.results.map((r, i) => {
                const [num, label] = splitResult(r);
                return (
                  <div key={i} className="result-pill">
                    <b>{num}</b>
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>
            {canVisit && (
              <a href={project.url} target="_blank" rel="noopener" className="btn btn-primary">
                Visit Project <span className="btn-arrow">&rarr;</span>
              </a>
            )}
            <Link to="/contact" className="btn btn-ghost" onClick={onClose}>
              Start a Similar Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}