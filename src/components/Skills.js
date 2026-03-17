// components/Skills.js
// Displays skills from portfolioData.js in a responsive grid, grouped by category.
import React, { useMemo } from "react";
import { skills } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import "./Skills.css";

export default function Skills() {
  const titleRef = useReveal();
  const gridRef  = useReveal(0.1);

  // Group skills by category automatically
  const grouped = useMemo(() => {
    return skills.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    }, {});
  }, []);

  return (
    <section id="skills" className="section skills">
      <div className="container">
        {/* Heading */}
        <div className="reveal" ref={titleRef}>
          <p className="section-label">What I work with</p>
          <h2 className="section-title">Skills</h2>
          <div className="section-divider" />
        </div>

        {/* Category groups */}
        <div className="skills__groups stagger" ref={gridRef}>
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="skills__group">
              <h3 className="skills__category">{category}</h3>
              <div className="skills__grid">
                {items.map((skill) => (
                  <div key={skill.name} className="skill-card">
                    <span className="skill-card__icon">{skill.icon}</span>
                    <span className="skill-card__name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
