// components/Experience.js
// Vertical timeline showing work experience from portfolioData.js.
import React from "react";
import { experience } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import "./Experience.css";

export default function Experience() {
  const titleRef = useReveal();
  const timelineRef = useReveal(0.1);

  return (
    <section id="experience" className="section experience">
      <div className="container">
        {/* Heading */}
        <div className="reveal" ref={titleRef}>
          <p className="section-label">My journey</p>
          <h2 className="section-title">Experience</h2>
          <div className="section-divider" />
        </div>

        {/* Timeline */}
        <div className="timeline stagger" ref={timelineRef}>
          {experience.map((job) => (
            <div key={job.id} className="timeline__item">
              {/* Dot + line */}
              <div className="timeline__track">
                <div className="timeline__dot" />
                <div className="timeline__line" />
              </div>

              {/* Content */}
              <div className="timeline__content card">
                <div className="timeline__header">
                  <div>
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <div className="timeline__meta">
                    <span className="tag">{job.type}</span>
                    <span className="timeline__duration">{job.duration}</span>
                  </div>
                </div>

                <p className="timeline__location">📍 {job.location}</p>

                <ul className="timeline__bullets">
                  {job.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
