import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { PaperAirplane, StarDoodle, SparkleDoodle, StampBadge, HeartDoodle } from './Doodles';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  // Customizable contact placeholders
  const socialLinks = {
    github: "https://github.com/",       // Replace with your GitHub profile link
    linkedin: "https://linkedin.com/in/", // Replace with your LinkedIn profile link
    email: "your.email@example.com"       // Replace with your real email address
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    // After 4 seconds, reset
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4500);
  };

  return (
    <section id="contact" className="section-wrapper contact-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>SAY HELLO</span>
            </div>
            <h2 className="section-title">
              Let's Connect!
              <span className="title-doodle" aria-hidden="true">
                <SparkleDoodle size={24} color="#78B5F5" />
              </span>
            </h2>
            <p className="section-subtitle">
              Have an idea, want to collaborate, or just want to say hello? I'd love to connect!
            </p>
          </div>
        </ScrollReveal>

        {/* Main Contact Paper Card */}
        <div className="contact-main-grid">
          {/* Left Column: Visual Scrapbook Card with animated airplane & envelope */}
          <ScrollReveal delay={150} direction="right">
            <div className="contact-info-paper paper-card graph-paper-pattern">
              <div className="washi-tape-strip tape-top-center"></div>

              <div className="airplane-envelope-stage" aria-hidden="true">
                {/* Paper airplane flying across */}
                <div className="flight-route-path">
                  <svg viewBox="0 0 200 60" fill="none" className="dashed-flight-arc">
                    <path d="M10 50 Q 80 10 170 35" stroke="#78B5F5" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" />
                  </svg>
                  <div className="contact-paper-plane anim-float">
                    <PaperAirplane width={34} height={34} color="#78B5F5" />
                  </div>
                </div>

                {/* Cute Envelope Illustration */}
                <div className="illustrated-envelope">
                  <div className="envelope-back"></div>
                  <div className="envelope-letter">
                    <div className="mini-letter-line line-1"></div>
                    <div className="mini-letter-line line-2"></div>
                    <span className="envelope-heart">💙</span>
                  </div>
                  <div className="envelope-front"></div>
                </div>
              </div>

              <h3 className="connect-card-title">Let's build something wonderful together</h3>
              <p className="connect-card-text">
                Whether you're interested in discussing a hackathon project, sharing advice for a Computer Science student, or exploring creative ideas, my inbox is always open.
              </p>

              {/* Social buttons */}
              <div className="contact-links-list">
                <a 
                  href={socialLinks.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-btn github-btn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  <span>GitHub Profile</span>
                  <span className="ext-icon">↗</span>
                </a>

                <a 
                  href={socialLinks.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-btn linkedin-btn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <span>LinkedIn Profile</span>
                  <span className="ext-icon">↗</span>
                </a>

                <a 
                  href={`mailto:${socialLinks.email}`}
                  className="social-btn email-btn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                  <span>Email (Click to Mail)</span>
                  <span className="ext-icon">✉</span>
                </a>
              </div>

              <div className="contact-note-footer handwritten">
                <span>✦ Customize your URLs in <code>src/components/Contact.jsx</code></span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Friendly Interactive Note / Message Box */}
          <ScrollReveal delay={250} direction="left">
            <div className="contact-form-paper paper-card">
              <div className="washi-tape-strip tape-top-right"></div>

              <div className="form-card-header">
                <span className="scrapbook-sticker">✦ LEAVE A NOTE</span>
                <h3 className="form-title">Send a Quick Message</h3>
              </div>

              {formSubmitted ? (
                <div className="submission-success-box">
                  <div className="success-icon anim-bounce">
                    <HeartDoodle size={36} color="#78B5F5" />
                  </div>
                  <h4 className="success-title">Message Simulated! 💙</h4>
                  <p className="success-text">
                    Thank you so much for reaching out! Since this is a static portfolio, please feel free to drop an email or connect with Vedika directly on LinkedIn.
                  </p>
                  <span className="success-tag handwritten">~ looking forward to connecting! ✦</span>
                </div>
              ) : (
                <form className="contact-scrap-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name <span className="field-star">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="scrap-input"
                      placeholder="e.g. Maya Chen"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      Your Email <span className="field-star">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="scrap-input"
                      placeholder="e.g. maya@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">
                      Your Message or Note <span className="field-star">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      className="scrap-textarea"
                      placeholder="Hi Vedika! Loved exploring your portfolio..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn-primary contact-submit-btn">
                    <span>Send Message</span>
                    <PaperAirplane width={18} height={18} color="#FFFFFF" />
                  </button>

                  <p className="form-micro-hint handwritten">
                    "Every great conversation starts with a simple hello."
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

