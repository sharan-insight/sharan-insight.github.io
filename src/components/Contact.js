// components/Contact.js
// Contact section with email/social links and a simple UI contact form.
import React, { useState } from "react";
import { personalInfo, socialLinks } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import "./Contact.css";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const ref = useReveal();

  // Form state
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  if (!form.name || !form.email || !form.message) {
    setError("Please fill in all fields.");
    return;
  }
  setError("");
  emailjs.send(
    "service_yk14qhl",   // replace this service id
    "template_y9vb2ub",  // replace this template id
    {
      from_name: form.name,
      from_email: form.email,
      message: form.message,
    },
    "WSAcTbd0PHDF_EZ2B"    // replace this API key public
  )
  .then(() => {
    setSubmitted(true);
  })
  .catch((err) => {
    console.error(err);
    setError("Failed to send message. Try again.");
  });
  };

  const CONTACT_ITEMS = [
    { icon: "✉️", label: "Email",    value: personalInfo.email,      href: `mailto:${personalInfo.email}` },
    { icon: "💼", label: "LinkedIn", value: "linkedin.com/in/sharan-insight", href: socialLinks.linkedin },
    { icon: "🐙", label: "GitHub",   value: "github.com/sharan-insight",      href: socialLinks.github  },
  ];

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="reveal" ref={ref}>
          <p className="section-label">Get in touch</p>
          <h2 className="section-title">Contact</h2>
          <div className="section-divider" />
        </div>

        <div className="contact__grid">
          {/* Left — Info */}
          <div className="contact__info">
            <p className="contact__intro">
              I'm always open to new opportunities, collaborations, or just a
              good conversation about tech. Drop me a message!
            </p>

            <ul className="contact__links">
              {CONTACT_ITEMS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer" className="contact__link-item">
                    <span className="contact__link-icon">{item.icon}</span>
                    <div>
                      <p className="contact__link-label">{item.label}</p>
                      <p className="contact__link-value">{item.value}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Form */}
          <div className="contact__form-wrap card">
            {submitted ? (
              <div className="contact__success">
                <span className="contact__success-icon">🎉</span>
                <h3>Message sent!</h3>
                <p>Thanks for reaching out. I'll get back to you shortly.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Hi Sharan, I'd love to..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                {error && <p className="contact__error">{error}</p>}

                <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
