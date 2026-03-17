// components/Sidebar.js
// Floating vertical sidebar showing current section indicator (desktop).
import React, { useState, useEffect } from "react";
import "./Sidebar.css";

const SECTIONS = ["hero", "about", "skills", "projects", "experience", "certificates", "contact"];

export default function Sidebar() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observers = [];

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <aside className="sidebar" aria-label="Section navigation dots">
      {SECTIONS.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          className={`sidebar__dot ${active === id ? "sidebar__dot--active" : ""}`}
          title={id.charAt(0).toUpperCase() + id.slice(1)}
          aria-label={`Go to ${id} section`}
        />
      ))}
    </aside>
  );
}
