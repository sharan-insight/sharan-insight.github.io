// components/About.js
// About section — bio text, quick facts, and location.
import React from "react";
import { personalInfo, socialLinks } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import "./About.css";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__inner reveal" ref={ref}>
          {/* Left — Text */}
          <div className="about__text">
            <p className="section-label">Who I am</p>
            <h2 className="section-title">About Me</h2>
            <div className="section-divider" />

            <p className="about__bio">{personalInfo.bio}</p>

            {/* Quick facts */}
            <ul className="about__facts">
              <li>
                <span className="about__fact-icon">📍</span>
                <span>{personalInfo.location}</span>
              </li>
              <li>
                <span className="about__fact-icon">✉️</span>
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </li>
              <li>
                <span className="about__fact-icon">🔗</span>
                <a href={socialLinks.github} target="_blank" rel="noreferrer">github.com/sharan-insight</a>
              </li>
            </ul>

            {/* Resume button */}
            <a href={personalInfo.resumeUrl} className="btn btn-primary" download>
              📄 Download Resume
            </a>
          </div>

          {/* Right — Avatar / decorative card */}
          <div className="about__avatar-wrap">
            {personalInfo.avatar ? (
              <img src={personalInfo.avatar} alt={personalInfo.name} className="about__avatar-img" />
            ) : (
              <div className="about__avatar-placeholder">
                {/* Decorative initials block */}
                <span className="about__initials">
                  {personalInfo.name.split(" ").map(n => n[0]).join("")}
                </span>
              </div>
            )}
            {/* Floating accent card */}
            <div className="about__badge">
              <span className="about__badge-emoji">🚀</span>
              <span>Open to Work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
