// components/Footer.js
import React from "react";
import { personalInfo, socialLinks } from "../data/portfolioData";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} {personalInfo.name}. Built with React & ☕.
        </p>
        <div className="footer__links">
          <a href={socialLinks.github}   target="_blank" rel="noreferrer">GitHub</a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
