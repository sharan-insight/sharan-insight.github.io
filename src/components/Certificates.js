// components/Certificates.js
// Certificate cards from portfolioData.js.
// Add new certs by editing the certificates array in portfolioData.js.
import React from "react";
import { certificates } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import "./Certificates.css";

export default function Certificates() {
  const titleRef = useReveal();
  const gridRef  = useReveal(0.1);

  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        {/* Heading */}
        <div className="reveal" ref={titleRef}>
          <p className="section-label">Credentials</p>
          <h2 className="section-title">Certificates</h2>
          <div className="section-divider" />
        </div>

        {/* Grid — auto-renders all certs from data file */}
        <div className="certificates__grid stagger" ref={gridRef}>
          {certificates.map((cert) => (
            <a
              key={cert.id}
              href={cert.url || "#"}
              target="_blank"
              rel="noreferrer"
              className="cert-card card"
            >
              {/* Image */}
              <div className="cert-card__image">
                {cert.image ? (
                  <img src={cert.image} alt={cert.title} />
                ) : (
                  <div className="cert-card__image-placeholder">🏅</div>
                )}
              </div>

              {/* Body */}
              <div className="cert-card__body">
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__org">{cert.organization}</p>
                <span className="cert-card__year tag">{cert.year}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
