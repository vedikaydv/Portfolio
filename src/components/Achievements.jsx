import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle, StampBadge } from './Doodles';

export default function Achievements() {
  // Verified learning journeys & clearly marked placeholders
  const achievements = [
    {
      title: "Smart India Hackathon (SIH) 2026 Initiative",
      category: "Hackathon Participation / Concept",
      status: "PROJECT MILESTONE",
      issuedBy: "National Innovation Challenge",
      date: "[2026 / Active Submission]",
      description: "Spearheaded the conceptualization of an AI-enabled competency gap identifier and automated quiz generator for civil services training.",
      badge: "✦ HACKATHON",
      ribbonColor: "#78B5F5",
      isVerified: true
    },
    {
      title: "WorldQuant BRAIN Quantitative Exploration",
      category: "Research & Simulation Milestone",
      status: "LEARNING MILESTONE",
      issuedBy: "WorldQuant BRAIN Platform",
      date: "[Learning Journey]",
      description: "Completed exploratory modules on quantitative finance, alpha signal construction, predictive modeling, and backtest analysis.",
      badge: "✦ RESEARCH",
      ribbonColor: "#A9D1FF",
      isVerified: true
    },
    {
      title: "[Course Certification / Academic Milestone]",
      category: "Course Certificate / Competition Placeholder",
      status: "READY TO PERSONALIZE",
      issuedBy: "[Issuing Authority / University / Platform]",
      date: "[Month, Year]",
      description: "Space reserved for completed computer science certifications, online specializations, coding contests, or academic recognitions.",
      badge: "✦ PLACEHOLDER",
      ribbonColor: "#D7E8FA",
      isVerified: false
    }
  ];

  return (
    <section id="achievements" className="section-wrapper achievements-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>RECOGNITION & PROGRESS</span>
            </div>
            <h2 className="section-title">
              Milestones Along the Way
              <span className="title-doodle" aria-hidden="true">
                <SparkleDoodle size={24} color="#78B5F5" />
              </span>
            </h2>
            <p className="section-subtitle">
              Celebrating verified learning milestones and hackathons. Each certificate reflects dedication, curiosity, and hours of hands-on practice.
            </p>
          </div>
        </ScrollReveal>

        {/* Certificate Cards Gallery */}
        <div className="achievements-grid">
          {achievements.map((item, index) => (
            <ScrollReveal key={index} delay={index * 130} direction="up">
              <div className={`certificate-card paper-card ${!item.isVerified ? 'is-placeholder-card' : ''}`}>
                <div className="washi-tape-strip tape-top-center"></div>

                {/* Ribbon Tag in Top Corner */}
                <div className="certificate-ribbon" style={{ background: item.ribbonColor }}>
                  <StarDoodle size={12} color="#19365B" />
                </div>

                <div className="certificate-inner-border">
                  <div className="certificate-top-meta">
                    <span className="scrapbook-sticker">{item.badge}</span>
                    <span className="cert-date handwritten">{item.date}</span>
                  </div>

                  <h3 className="cert-title">{item.title}</h3>
                  <div className="cert-issuer">
                    <span className="issuer-label">Organization:</span>
                    <strong>{item.issuedBy}</strong>
                  </div>

                  <p className="cert-desc">{item.description}</p>

                  <div className="certificate-footer">
                    <div className="cert-status-chip">
                      <span className="status-dot"></span>
                      <span>{item.status}</span>
                    </div>
                    {item.isVerified ? (
                      <span className="cert-verified-stamp handwritten">
                        verified milestone ✓
                      </span>
                    ) : (
                      <span className="cert-placeholder-tag handwritten">
                        ~ ready for your certificate
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Friendly Milestone Empty-State / Addition Invitation Card */}
        <ScrollReveal delay={300}>
          <div className="achievements-note-box paper-card graph-paper-pattern">
            <div className="washi-tape-strip tape-top-left"></div>
            <div className="note-content-row">
              <div className="stamp-col">
                <StampBadge label="GROWING RECORD" />
              </div>
              <div className="note-text-col">
                <h4 className="note-heading">More Milestones in Progress</h4>
                <p className="note-body">
                  As I continue tackling hackathons, university courses, and technical challenges, this section will expand with direct certificate links, verification badges, and project honors.
                </p>
                <span className="note-caption handwritten">
                  ~ Updated in real time as new milestones are unlocked! 🚀
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

