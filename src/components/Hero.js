// components/Hero.js
// Full-screen hero section with animated headline, CTA buttons, and decorative elements.
import React, { useEffect, useRef } from "react";
import { personalInfo, socialLinks } from "../data/portfolioData";
import "./Hero.css";

export default function Hero() {
  const heroRef = useRef(null);

  // Subtle parallax on the decorative blob as user scrolls
  useEffect(() => {
    const el = heroRef.current;
    const onScroll = () => {
      if (el) {
        el.style.setProperty("--scroll-y", `${window.scrollY * 0.15}px`);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      {/* Decorative blobs */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />

      <div className="container hero__content">
        {/* Label */}
        <div className="hero__eyebrow">
          <span className="hero__status-dot" />
          Available for opportunities
        </div>

        {/* Main headline */}
        <h1 className="hero__title">
          Hi, I'm <span className="hero__name">{personalInfo.name}</span>
          <br />
          <span className="hero__role">{personalInfo.title}</span>
        </h1>

        {/* Tagline */}
        <p className="hero__tagline">{personalInfo.tagline}</p>

        {/* CTAs */}
        <div className="hero__ctas">
          <a href="#projects" className="btn btn-primary">
            View My Work ↓
          </a>
          <a href={personalInfo.resumeUrl} className="btn btn-outline" download>
            📄 Download Resume
          </a>
        </div>

        {/* Social links */}
        <div className="hero__socials">
          <a href={socialLinks.github}   target="_blank" rel="noreferrer" className="hero__social-link">GitHub</a>
          <span className="hero__social-sep">·</span>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="hero__social-link">LinkedIn</a>
          <span className="hero__social-sep">·</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  );
}
