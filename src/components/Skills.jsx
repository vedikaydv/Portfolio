import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle, StampBadge } from './Doodles';

export default function Skills() {
  // Confirmed skills strictly adhering to instructions (HTML and CSS only)
  const confirmedSkills = [
    {
      name: "HTML",
      subtitle: "HyperText Markup Language",
      description: "Structuring clean, accessible, and semantic web pages with proper hierarchy, metadata, and modern standards.",
      tag: "CONFIRMED SKILL",
      color: "#78B5F5",
      icon: (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#19365B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
          <line x1="14" y1="4" x2="10" y2="20" stroke="#78B5F5" strokeWidth="2"></line>
        </svg>
      ),
      topics: ["Semantic Tags", "Accessibility (a11y)", "Page Structure", "Web Forms"]
    },
    {
      name: "CSS",
      subtitle: "Cascading Style Sheets",
      description: "Crafting beautiful, responsive, and responsive user interfaces with custom pastel color palettes, flexbox, grid, and smooth keyframe animations.",
      tag: "CONFIRMED SKILL",
      color: "#A9D1FF",
      icon: (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#19365B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" stroke="#78B5F5"></circle>
          <path d="M8 12c1-2 3-3 4-3s3 1 4 3-1 3-4 3-3-1-4-3z"></path>
          <path d="M12 2a10 10 0 0 0 0 20" fill="#D9EBFF" stroke="#78B5F5"></path>
        </svg>
      ),
      topics: ["Flexbox & Grid Layouts", "Responsive Media Queries", "Custom Variables", "CSS Animations"]
    }
  ];

  // Up next / on the learning radar (clearly designated as future exploration, not claimed as established skills)
  const learningRadar = [
    { name: "JavaScript", focus: "Dynamic web logic & interactivity" },
    { name: "Python", focus: "Programming concepts & logic" },
    { name: "React", focus: "Component-based architecture" },
    { name: "Git & GitHub", focus: "Version control & collaboration" }
  ];

  return (
    <section id="skills" className="section-wrapper skills-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>CORE TOOLKIT</span>
            </div>
            <h2 className="section-title">
              Things I'm Learning
              <span className="title-doodle" aria-hidden="true">
                <SparkleDoodle size={24} color="#78B5F5" />
              </span>
            </h2>
            <p className="section-subtitle">
              Every master was once a beginner. Here are the core foundations I'm actively practicing and growing every day.
            </p>
          </div>
        </ScrollReveal>

        {/* Confirmed Skills Grid */}
        <div className="skills-main-grid">
          {confirmedSkills.map((skill, idx) => (
            <ScrollReveal key={idx} delay={idx * 150} direction="up">
              <div className="skill-card paper-card">
                <div className="washi-tape-strip tape-top-center"></div>

                <div className="skill-card-top">
                  <div className="skill-icon-box">
                    {skill.icon}
                  </div>
                  <span className="skill-badge scrapbook-sticker">
                    ✦ {skill.tag}
                  </span>
                </div>

                <h3 className="skill-name">{skill.name}</h3>
                <span className="skill-subtitle handwritten">{skill.subtitle}</span>
                <p className="skill-description">{skill.description}</p>

                <div className="skill-topics-list">
                  {skill.topics.map((t, tIdx) => (
                    <span key={tIdx} className="skill-topic-chip">
                      ✓ {t}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Learning Radar / Expandable section */}
        <ScrollReveal delay={250}>
          <div className="learning-radar-container paper-card graph-paper-pattern">
            <div className="washi-tape-strip tape-top-left"></div>
            <div className="washi-tape-strip tape-top-right"></div>

            <div className="radar-header">
              <div className="radar-title-group">
                <span className="radar-badge handwritten">✦ on my radar</span>
                <h3 className="radar-title">Next Horizons to Explore</h3>
              </div>
              <p className="radar-subtext">
                Technologies and tools currently queued for deep-dive exploration as I advance my Computer Science journey.
              </p>
            </div>

            <div className="radar-chips-grid">
              {learningRadar.map((item, idx) => (
                <div key={idx} className="radar-chip-card">
                  <div className="radar-chip-top">
                    <span className="chip-bullet">🎯</span>
                    <strong className="chip-name">{item.name}</strong>
                  </div>
                  <span className="chip-focus">{item.focus}</span>
                </div>
              ))}
            </div>

            <div className="radar-footer-note handwritten">
              <span>💡 Easily add new skills in <code>src/components/Skills.jsx</code> once you master them!</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

