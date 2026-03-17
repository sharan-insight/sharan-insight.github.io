// components/Projects.js
// Shows project cards from portfolioData.js.
// Automatically updates when new projects are added to the array.
import React, { useState } from "react";
import { projects } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import "./Projects.css";

export default function Projects() {
  const titleRef = useReveal();
  const gridRef  = useReveal(0.08);
  const [filter, setFilter] = useState("All");

  // Derive unique filter tabs from project data
  const tabs = ["All", "Featured"];

  const filtered = projects.filter((p) => {
    if (filter === "Featured") return p.featured;
    return true;
  });

  return (
    <section id="projects" className="section projects">
      <div className="container">
        {/* Heading */}
        <div className="reveal" ref={titleRef}>
          <p className="section-label">What I've built</p>
          <h2 className="section-title">Projects</h2>
          <div className="section-divider" />
        </div>

        {/* Filter tabs */}
        <div className="projects__tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`projects__tab ${filter === tab ? "projects__tab--active" : ""}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Project cards grid */}
        <div className="projects__grid stagger" ref={gridRef}>
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Individual project card ── */
function ProjectCard({ project }) {
  return (
    <article className="project-card card">
      {/* Image / placeholder */}
      <div className="project-card__image">
        {project.image ? (
          <img src={project.image} alt={project.title} />
        ) : (
          <div className="project-card__image-placeholder">
            <span>🛠️</span>
          </div>
        )}
        {project.featured && (
          <span className="project-card__featured-badge">Featured</span>
        )}
      </div>

      {/* Body */}
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        {/* Technologies */}
        <div className="project-card__tech">
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>

        {/* Links */}
        <div className="project-card__links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline btn--sm">
              GitHub ↗
            </a>
          )}
          {project.demo && project.demo !== "#" && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary btn--sm">
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
