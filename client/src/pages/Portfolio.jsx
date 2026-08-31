import { useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS, PROJECT_ORDER, FILTERS } from "../data/site";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectModal } from "../components/ProjectModal";

const order = Array.isArray(PROJECT_ORDER) && PROJECT_ORDER.length ? PROJECT_ORDER : Object.keys(PROJECTS);
const allProjects = order.map((k) => ({ key: k, ...PROJECTS[k] })).filter(Boolean);

const CATEGORY_TO_KEY = {
  Websites: "websites",
  AI: "ai",
  "UI UX": "uiux",
  Branding: "branding",
  Apps: "apps",
  Agents: "agents",
};

const splitTags = (tech) => (tech ? tech.split(/[·|,]/).map((t) => t.trim()).filter(Boolean) : []);

export function PortfolioPage() {
  const [filter, setFilter] = useState("all");
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      <section className="page-hero">
        <div className="hero-blob b1" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="eyebrow">Portfolio</span>
            <h1>
              Our <span className="serif-italic grad-text">work.</span>
            </h1>
            <p>Real projects, real results — case studies from recent client work.</p>
          </div>
        </div>
      </section>

      <section className="portfolio section-pad">
        <div className="container">
          <div className="filter-bar" data-reveal>
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`filter-btn${filter === f.key ? " active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {allProjects.map((p, i) => {
              const key = CATEGORY_TO_KEY[p.category] || "all";
              const hidden = filter !== "all" && key !== filter;
              return (
                <div key={p.key} className="pf-item" style={hidden ? { display: "none" } : undefined}>
                  <ProjectCard
                    image={p.image}
                    cat={p.category}
                    title={p.title}
                    desc={p.overview}
                    tags={splitTags(p.tech)}
                    delay={String(1 + (i % 3))}
                    onOpen={() => setActiveProject(p)}
                  />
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
              Want results <span className="serif-italic grad-text">like these?</span>
            </h2>
            <p>Let&apos;s build your success story — from idea to launch.</p>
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