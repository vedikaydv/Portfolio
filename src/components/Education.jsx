import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle } from './Doodles';

export default function Education() {
  const educationMilestones = [
    {
      type: "current",
      degree: "B.Tech in Computer Science",
      institution: "Newton School of Technology, D.Y. Patil College of Engineering",
      timeline: "Expected graduation: 2030",
      statusBadge: "PURSUING (1ST YEAR)",
      description: "Building strong foundations in computer science, software engineering principles, algorithms, and modern web technologies.",
      highlights: [
        "Core Computer Science & Programming Fundamentals",
        "Full-Stack Web Development & Modern Developer Tools",
        "Hands-on Collaborative Projects & System Exploration"
      ],
      note: "excited for every semester's new challenges 🎒"
    },
    {
      type: "past",
      degree: "Higher Secondary Education (Class XII)",
      institution: "Lotus Convent School, Bangred",
      timeline: "Completed 2026",
      statusBadge: "COMPLETED",
      description: "Completed higher secondary education with a focused curriculum in Science and Mathematics.",
      highlights: [
        "Focus on Mathematics & Analytical Thinking",
        "Developing strong quantitative and reasoning skills"
      ],
      note: "deepening interest in science & computing 🌟"
    },
    {
      type: "past",
      degree: "Secondary Education (Class X)",
      institution: "St. Thomas Higher Secondary School, Barnagar",
      timeline: "Completed 2024",
      statusBadge: "COMPLETED",
      description: "Completed secondary education with solid academic foundations and an early curiosity for technology.",
      highlights: [
        "Foundational Academics & Science Principles",
        "Early curiosity for technology and creative exploration"
      ],
      note: "where the curiosity for tech started 🚀"
    }
  ];

  return (
    <section id="education" className="section-wrapper education-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>ACADEMIC PATH</span>
            </div>
            <h2 className="section-title">
              Education
              <span className="title-doodle" aria-hidden="true">
                <StarDoodle size={22} color="#78B5F5" />
              </span>
            </h2>
            <p className="section-subtitle">
              Milestones, foundational studies, and my ongoing quest for knowledge.
            </p>
          </div>
        </ScrollReveal>

        {/* Timeline Container with Dashed Central Line */}
        <div className="timeline-wrapper">
          <div className="timeline-dashed-line" aria-hidden="true"></div>

          <div className="timeline-items-list">
            {educationMilestones.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`timeline-row ${isEven ? 'row-left' : 'row-right'}`}>
                  {/* Circular Node Marker */}
                  <div className="timeline-marker-wrapper" aria-hidden="true">
                    <div className="timeline-marker">
                      <StarDoodle size={14} color="#FFFFFF" />
                    </div>
                  </div>

                  {/* Timeline Card */}
                  <div className="timeline-card-col">
                    <ScrollReveal delay={index * 150} direction={isEven ? 'right' : 'left'}>
                      <div className="timeline-paper-card paper-card">
                        <div className="washi-tape-strip tape-top-center"></div>

                        {/* Top meta */}
                        <div className="timeline-meta">
                          <span className="timeline-badge scrapbook-sticker">
                            ✦ {item.statusBadge}
                          </span>
                          <span className="timeline-dates handwritten">
                            🗓️ {item.timeline}
                          </span>
                        </div>

                        {/* Degree & Institution */}
                        <h3 className="timeline-degree">{item.degree}</h3>
                        <h4 className="timeline-institution">{item.institution}</h4>

                        <p className="timeline-desc">{item.description}</p>

                        {/* Highlight points */}
                        <ul className="timeline-highlights">
                          {item.highlights.map((hl, hIdx) => (
                            <li key={hIdx}>
                              <span className="bullet-star">✦</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Card bottom annotation */}
                        <div className="timeline-card-footer">
                          <span className="timeline-note handwritten">
                            ~ {item.note}
                          </span>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
