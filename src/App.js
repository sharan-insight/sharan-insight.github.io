// App.js
// Root component. Manages dark/light mode and composes all sections.
import React, { useState, useEffect } from "react";
import "./App.css";

// Layout
import Navbar       from "./components/Navbar";
import Sidebar      from "./components/Sidebar";
import Footer       from "./components/Footer";

// Sections
import Hero         from "./components/Hero";
import About        from "./components/About";
import Skills       from "./components/Skills";
import Projects     from "./components/Projects";
import Experience   from "./components/Experience";
import Certificates from "./components/Certificates";
import Contact      from "./components/Contact";

export default function App() {
  // ── Dark / Light mode ──────────────────────────────────────
  // Read saved preference from localStorage, default to "light"
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    // Apply theme to <html> element so CSS variables kick in
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // ── Render ─────────────────────────────────────────────────
  return (
    <>
      {/* Fixed top navigation */}
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* Right-side section dots (desktop only) */}
      <Sidebar />

      {/* Main page sections */}
      <main>
        <Hero         />
        <About        />
        <Skills       />
        <Projects     />
        <Experience   />
        <Certificates />
        <Contact      />
      </main>

      <Footer />
    </>
  );
}
