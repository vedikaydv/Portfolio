import React, { useState, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle } from './Doodles';
import { projectsData, achievementsData } from '../data/projects';

export default function Projects() {
  const [expandedDetails, setExpandedDetails] = useState({
    streetsignal: true,
    'sih-platform': true
  });
  const [showWorldQuantModal, setShowWorldQuantModal] = useState(false);
  const [showHacktoberfestModal, setShowHacktoberfestModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowWorldQuantModal(false);
        setShowHacktoberfestModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleDetails = (projectId) => {
    setExpandedDetails((prev) => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  const certificates = [
    {
      level: "Gold Level",
      badge: "🥇 GOLD LEVEL",
      image: "/certificates/cert1.png",
      description: "In recognition for reaching Gold Level in the WorldQuant Challenge®"
    },
    {
      level: "Silver Level",
      badge: "🥈 SILVER LEVEL",
      image: "/certificates/cert2.png",
      description: "In recognition for reaching Silver Level in the WorldQuant Challenge®"
    },
    {
      level: "Bronze Level",
      badge: "🥉 BRONZE LEVEL",
      image: "/certificates/cert3.png",
      description: "In recognition for reaching Bronze Level in the WorldQuant Challenge®"
    }
  ];

  const getIllustration = (projectId) => {
    if (projectId === 'streetsignal') {
      return (
        <svg viewBox="0 0 320 180" className="project-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="180" fill="#F0F7FF" rx="8" />
          {/* City Grid Roads */}
          <path d="M40 90 H280 M160 20 V160 M90 40 V140 M230 40 V140" stroke="#D7E8FA" strokeWidth="3" strokeDasharray="6 6"/>
          {/* Signal Connection Nodes */}
          <circle cx="90" cy="90" r="14" fill="#D9EBFF" stroke="#78B5F5" strokeWidth="2" />
          <circle cx="90" cy="90" r="6" fill="#19365B" />
          <circle cx="160" cy="60" r="16" fill="#A9D1FF" stroke="#78B5F5" strokeWidth="2" />
          <circle cx="160" cy="60" r="7" fill="#19365B" />
          <circle cx="230" cy="110" r="14" fill="#D9EBFF" stroke="#78B5F5" strokeWidth="2" />
          <circle cx="230" cy="110" r="6" fill="#19365B" />
          {/* Connecting Lines */}
          <path d="M90 90 L160 60 L230 110" stroke="#78B5F5" strokeWidth="2.5" strokeDasharray="4 4" />
          {/* Signal Waves */}
          <circle cx="160" cy="60" r="28" stroke="#78B5F5" strokeWidth="1.5" opacity="0.6" strokeDasharray="2 3" />
          <circle cx="160" cy="60" r="40" stroke="#A9D1FF" strokeWidth="1" opacity="0.4" strokeDasharray="4 4" />
          {/* Location Pin */}
          <path d="M160 38 C153 38 148 43 148 50 C148 58 160 70 160 70 C160 70 172 58 172 50 C172 43 167 38 160 38 Z" fill="#78B5F5" stroke="#19365B" strokeWidth="1.5" />
          <circle cx="160" cy="48" r="3.5" fill="#FFFFFF" />
        </svg>
      );
    }
    if (projectId === 'sih-platform') {
      return (
        <svg viewBox="0 0 320 180" className="project-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="180" fill="#F0F7FF" rx="8" />
          {/* AI Neural / Network Graphic */}
          <rect x="50" y="45" width="85" height="100" rx="6" fill="#FFFFFF" stroke="#A9D1FF" strokeWidth="1.5" />
          <line x1="62" y1="65" x2="115" y2="65" stroke="#78B5F5" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="62" y1="80" x2="120" y2="80" stroke="#D7E8FA" strokeWidth="2" strokeLinecap="round" />
          <line x1="62" y1="95" x2="105" y2="95" stroke="#D7E8FA" strokeWidth="2" strokeLinecap="round" />
          <line x1="62" y1="110" x2="118" y2="110" stroke="#D7E8FA" strokeWidth="2" strokeLinecap="round" />
          {/* Transfer Arrow */}
          <path d="M150 95 H180 M172 88 L182 95 L172 102" stroke="#78B5F5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* AI Brain & Quiz Output */}
          <rect x="195" y="40" width="80" height="90" rx="6" fill="#D9EBFF" stroke="#78B5F5" strokeWidth="1.5" />
          <circle cx="235" cy="70" r="18" fill="#FFFFFF" stroke="#19365B" strokeWidth="1.5" />
          <path d="M230 70 L234 74 L242 66" stroke="#78B5F5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="208" y="100" width="54" height="6" rx="3" fill="#78B5F5" />
          <rect x="208" y="112" width="40" height="6" rx="3" fill="#A9D1FF" />
          {/* Floating Sparkles */}
          <path d="M140 40 L143 48 L151 51 L143 54 L140 62 L137 54 L129 51 L137 48 Z" fill="#78B5F5" />
        </svg>
      );
    }
    return null;
  };

  return (
    <section id="projects" className="section-wrapper projects-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>EXPLORATIONS & WORK</span>
            </div>
            <h2 className="section-title">
              Little Ideas, Real Projects
              <span className="title-doodle" aria-hidden="true">
                <SparkleDoodle size={24} color="#78B5F5" />
              </span>
            </h2>
            <p className="section-subtitle">
              Each project is a chapter in my learning journey — from hackathons and system architectures to civic tech and AI solutions.
            </p>
          </div>
        </ScrollReveal>

        {/* Polaroid Cards Grid */}
        <div className="projects-grid">
          {projectsData.map((project, idx) => {
            const isExpanded = expandedDetails[project.id];
            return (
              <ScrollReveal key={project.id} delay={idx * 140} direction="up">
                <article 
                  className="project-polaroid polaroid-frame"
                  style={{ '--polaroid-rotate': project.rotation }}
                >
                  <div className={`washi-tape-strip ${project.tape}`}></div>

                  {/* Top Category Badge */}
                  <div className="polaroid-meta-bar">
                    <span className="project-category-badge scrapbook-sticker">
                      ✦ {project.category}
                    </span>
                    {project.badge && (
                      <span className="project-hackathon-badge scrapbook-sticker">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Polaroid Visual Illustration Area */}
                  <div className="polaroid-photo-frame">
                    {getIllustration(project.id)}
                    <div className="polaroid-inner-shadow"></div>
                  </div>

                  {/* Polaroid Content Area */}
                  <div className="polaroid-body">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>

                    {/* Highlight callout */}
                    <div className="project-highlight-box">
                      <span className="highlight-icon">💡</span>
                      <span className="highlight-text">{project.keyHighlight}</span>
                    </div>

                    {/* Technology Tags */}
                    <div className="project-tags-row">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="project-tag-pill">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Compact Project Details Panel (5 Required Pillars) */}
                    <div className="project-details-container">
                      <button
                        type="button"
                        className="btn-details-toggle"
                        onClick={() => toggleDetails(project.id)}
                        aria-expanded={isExpanded}
                      >
                        <span className="toggle-label-wrap">
                          <span className="toggle-icon">📌</span>
                          <span className="toggle-title">Project Details & Architecture</span>
                        </span>
                        <span className={`toggle-chevron ${isExpanded ? 'rotated' : ''}`}>
                          {isExpanded ? '▴ Hide' : '▾ View'}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="project-details-panel">
                          {/* 1. Problem Statement */}
                          <div className="project-detail-block">
                            <div className="detail-block-header">
                              <span className="detail-emoji">🎯</span>
                              <span className="detail-heading">Problem Statement</span>
                            </div>
                            <p className="detail-body-text">{project.problemStatement}</p>
                          </div>

                          {/* 2. Solution Architecture */}
                          <div className="project-detail-block">
                            <div className="detail-block-header">
                              <span className="detail-emoji">🏗️</span>
                              <span className="detail-heading">Solution Architecture</span>
                            </div>
                            <p className="detail-body-text">{project.solutionArchitecture}</p>
                          </div>

                          {/* 3. Tech Stack */}
                          <div className="project-detail-block">
                            <div className="detail-block-header">
                              <span className="detail-emoji">🛠️</span>
                              <span className="detail-heading">Tech Stack</span>
                            </div>
                            <div className="tech-stack-pills-wrap">
                              {project.techStack.map((tech, techIdx) => (
                                <span key={techIdx} className="tech-stack-pill">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* 4. My Contribution */}
                          <div className="project-detail-block">
                            <div className="detail-block-header">
                              <span className="detail-emoji">👤</span>
                              <span className="detail-heading">My Individual Contribution</span>
                            </div>
                            <p className="detail-body-text">{project.myContribution}</p>
                          </div>

                          {/* 5. Repository link with documentation (omitted if null) */}
                          {project.repoUrl && (
                            <div className="project-detail-block">
                              <div className="detail-block-header">
                                <span className="detail-emoji">📂</span>
                                <span className="detail-heading">Repository</span>
                              </div>
                              <div className="detail-repo-row">
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="detail-repo-link"
                                >
                                  <span>github.com/Hardikagg2008/The_Madhav_Matrix</span>
                                  <span className="link-arrow">↗</span>
                                </a>
                                <span className="detail-repo-note handwritten">
                                  (includes source code & technical documentation)
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="project-actions-row">
                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-project-view"
                          aria-label={`Explore ${project.title} on GitHub`}
                        >
                          <span>Explore Project</span>
                          <span className="action-icon">↗</span>
                        </a>
                      ) : project.presentationUrl ? (
                        <a
                          href={project.presentationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-project-view"
                          aria-label={`View ${project.title} presentation slide deck`}
                        >
                          <span>View Slide Deck</span>
                          <span className="action-icon">↗</span>
                        </a>
                      ) : null}

                      <div className="project-link-placeholders">
                        {project.hasCertificate && (
                          <button
                            type="button"
                            className="btn-project-cert"
                            onClick={() => setShowHacktoberfestModal(true)}
                            title="View Hacktoberfest Certificate"
                            aria-label="View Hacktoberfest Certificate"
                          >
                            <span className="cert-btn-icon">📜</span>
                            <span>View Certificate</span>
                          </button>
                        )}
                        {project.repoUrl && (
                          <a 
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-link-icon" 
                            title="Project GitHub Repository"
                            aria-label="Project GitHub Repository"
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}

          {/* Reusable Placeholder Card: More projects coming soon */}
          <ScrollReveal delay={300} direction="up">
            <article className="project-polaroid polaroid-frame placeholder-polaroid" style={{ '--polaroid-rotate': '1.8deg' }}>
              <div className="washi-tape-strip tape-top-center"></div>

              <div className="polaroid-meta-bar">
                <span className="project-category-badge scrapbook-sticker">
                  ✦ FUTURE HORIZONS
                </span>
              </div>

              <div className="polaroid-photo-frame placeholder-frame">
                <div className="placeholder-art">
                  <div className="easel-icon anim-float">
                    <SparkleDoodle size={36} color="#78B5F5" />
                  </div>
                  <span className="placeholder-scribble handwritten">
                    "ideas brewing in the lab..." ☕
                  </span>
                </div>
              </div>

              <div className="polaroid-body">
                <h3 className="project-title">More projects coming soon…</h3>
                <p className="project-description">
                  Currently building new prototypes, exploring frontend animations, and experimenting with software solutions. Stay tuned for updates!
                </p>

                <div className="project-highlight-box" style={{ background: '#F0F7FF', borderStyle: 'dashed' }}>
                  <span className="highlight-icon">✨</span>
                  <span className="highlight-text">
                    Vedika is continually turning creative sparks into code.
                  </span>
                </div>
              </div>
            </article>
          </ScrollReveal>
        </div>

        {/* Sub-section: Achievements */}
        <div className="achievements-sub-section">
          <ScrollReveal delay={100}>
            <div className="sub-section-header">
              <div className="section-tag">
                <StarDoodle size={16} color="#78B5F5" />
                <span>MILESTONES & RECOGNITION</span>
              </div>
              <h3 className="sub-section-title">
                Achievements
                <span className="title-doodle" aria-hidden="true">
                  <SparkleDoodle size={22} color="#78B5F5" />
                </span>
              </h3>
              <p className="sub-section-subtitle">
                Verified competition achievements, hackathon participations, and learning milestones.
              </p>
            </div>
          </ScrollReveal>

          <div className="achievements-cards-grid">
            {achievementsData.map((item) => (
              <ScrollReveal key={item.id} delay={120} direction="up">
                <article className="achievement-card paper-card">
                  <div className="washi-tape-strip tape-top-center"></div>

                  <div className="achievement-card-top">
                    <span className="scrapbook-sticker">{item.badge}</span>
                    <span className="achievement-date handwritten">🗓️ {item.date}</span>
                  </div>

                  <h4 className="achievement-title">{item.title}</h4>
                  <p className="achievement-desc">{item.description}</p>

                  <div className="achievement-card-actions">
                    <button
                      type="button"
                      className="btn-project-cert"
                      onClick={() => {
                        if (item.modalType === 'hacktoberfest') setShowHacktoberfestModal(true);
                        if (item.modalType === 'worldquant') setShowWorldQuantModal(true);
                      }}
                      aria-label={`Verify ${item.title}`}
                    >
                      <span className="cert-btn-icon">📜</span>
                      <span>{item.actionText}</span>
                    </button>
                    <span className="achievement-verified-tag handwritten">
                      verified milestone ✓
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* WorldQuant Brain Certificates Modal */}
      {showWorldQuantModal && (
        <div className="project-modal-backdrop" onClick={() => setShowWorldQuantModal(false)}>
          <div 
            className="project-modal-card paper-card cert-modal-card" 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wq-modal-title"
          >
            <div className="washi-tape-strip tape-top-center"></div>
            
            <button 
              className="modal-close-btn" 
              onClick={() => setShowWorldQuantModal(false)}
              aria-label="Close certificates modal"
            >
              ✕
            </button>

            <div className="modal-header">
              <span className="scrapbook-sticker">✦ WORLDQUANT CHALLENGE®</span>
              <h3 id="wq-modal-title" className="modal-title">WorldQuant BRAIN Certificates</h3>
              <p className="modal-text" style={{ marginTop: '6px' }}>
                Certificates of Accomplishment awarded to <strong>Vedika Yadav</strong> in recognition of reaching Gold, Silver, and Bronze levels in the WorldQuant Challenge®.
              </p>
            </div>

            {/* 3 Certificates Showcase */}
            <div className="certificates-gallery">
              {certificates.map((cert, cIdx) => (
                <div key={cIdx} className="certificate-item paper-card">
                  <div className="cert-badge-row">
                    <span className="scrapbook-sticker cert-tier-badge">{cert.badge}</span>
                    <a 
                      href={cert.image} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="cert-zoom-btn handwritten"
                    >
                      View Full Size ↗
                    </a>
                  </div>
                  <div className="certificate-img-wrapper">
                    <img 
                      src={cert.image} 
                      alt={`Vedika Yadav - ${cert.level} Certificate`}
                      className="certificate-image"
                      loading="lazy"
                    />
                  </div>
                  <p className="cert-caption handwritten">{cert.description}</p>
                </div>
              ))}
            </div>

            <div className="modal-footer-notice" style={{ marginTop: '20px' }}>
              <span className="handwritten">
                💡 Authorized and presented by Nitish Maini, Chief Strategy Officer of WorldQuant.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Hacktoberfest Certificate Modal */}
      {showHacktoberfestModal && (
        <div 
          className="project-modal-backdrop" 
          onClick={() => setShowHacktoberfestModal(false)}
        >
          <div 
            className="project-modal-card paper-card cert-modal-card" 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hf-modal-title"
          >
            <div className="washi-tape-strip tape-top-center"></div>
            
            <button 
              className="modal-close-btn" 
              onClick={() => setShowHacktoberfestModal(false)}
              aria-label="Close certificate modal"
            >
              ✕
            </button>

            <div className="modal-header">
              <span className="scrapbook-sticker cert-tier-badge">🏆 HACKTOBERFEST HACKATHON</span>
              <h3 id="hf-modal-title" className="modal-title">Hacktoberfest Certificate</h3>
              <p className="modal-text" style={{ marginTop: '6px' }}>
                Certificate awarded to <strong>Vedika Yadav</strong> in recognition of building and contributing <strong>StreetSignal</strong> during the Hacktoberfest hackathon.
              </p>
            </div>

            <div className="certificate-item paper-card">
              <div className="cert-badge-row">
                <span className="scrapbook-sticker">✦ OFFICIAL CERTIFICATE</span>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <a 
                    href="/certificates/hacktoberfest.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="cert-zoom-btn handwritten"
                  >
                    Open PDF ↗
                  </a>
                  <a 
                    href="/certificates/hacktoberfest.png" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="cert-zoom-btn handwritten"
                  >
                    View Full Size ↗
                  </a>
                </div>
              </div>
              <div className="certificate-img-wrapper">
                <img 
                  src="/certificates/hacktoberfest.png" 
                  alt="Hacktoberfest certificate – Vedika Yadav"
                  className="certificate-image"
                  loading="lazy"
                />
              </div>
              <p className="cert-caption handwritten">
                ~ Certificate of Completion • Hacktoberfest • Vedika Yadav 💙
              </p>
            </div>

            <div className="modal-footer-notice" style={{ marginTop: '20px' }}>
              <span className="handwritten">
                💡 Built and contributed during the Hacktoberfest civic engagement hackathon.
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
