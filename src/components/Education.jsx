import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle, StampBadge } from './Doodles';

export default function Education() {
  const educationMilestones = [
    {
      type: "current",
      degree: "Bachelor of Technology / Science in Computer Science",
      institution: "[Your University / College Name Here]",
      timeline: "[2023 – Present / Expected Graduation]",
      statusBadge: "CURRENTLY PURSUING",
      description: "Building foundational and practical knowledge in computer science, software engineering principles, algorithms, and web technologies.",
      highlights: [
        "Core: Data Structures, Algorithms & Problem Solving",
        "Web Foundations: HTML, CSS & Responsive Design",
        "Exploring Modern Developer Tools & Collaborative Projects"
      ],
      note: "excited for every semester's new challenges 🎒"
    },
    {
      type: "past",
      degree: "Higher Secondary / Pre-University Education",
      institution: "[Your High School / Junior College Name Here]",
      timeline: "[Year – Year]",
      statusBadge: "COMPLETED",
      description: "Completed secondary education with a focus on Science, Mathematics, and Computer Science fundamentals.",
      highlights: [
        "Focus on Mathematics & Analytical Thinking",
        "Early fascination with programming & technology"
      ],
      note: "where the curiosity for tech started 🌟"
    },
    {
      type: "future",
      degree: "Continuous Learning & Certifications",
      institution: "Online Platforms & Industry Workshops (e.g. Coursera, edX, etc.)",
      timeline: "Ongoing Journey",
      statusBadge: "IN PROGRESS & FUTURE GOALS",
      description: "Dedicated to continuous self-improvement through online coursework, hackathon challenges, and technical certifications.",
      highlights: [
        "Expanding Frontend & Modern Web frameworks",
        "Exploring AI systems, Data Analysis, and Open Source"
      ],
      note: "always learning something fresh 🚀"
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
              My Learning Journey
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

        {/* Informative placeholder helper banner */}
        <ScrollReveal delay={350}>
          <div className="education-customizer-banner">
            <span className="banner-icon">✏️</span>
            <div className="banner-text">
              <strong>Personalisation Note:</strong> The education cards above contain editable placeholders. You can easily update your college name, degree, and dates anytime in <code>src/components/Education.jsx</code>.
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

