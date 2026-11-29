import React, { useState, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle } from './Doodles';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showWorldQuantModal, setShowWorldQuantModal] = useState(false);
  const [showHacktoberfestModal, setShowHacktoberfestModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setShowWorldQuantModal(false);
        setShowHacktoberfestModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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

  const projects = [
    {
      id: 'streetsignal',
      title: 'StreetSignal',
      category: 'Complaint Management / Hackathon Project',
      tag: 'Hackathon Concept',
      badge: '🏆 Built at Hacktoberfest',
      description: "Built during the Hacktoberfest hackathon, StreetSignal helps cities make sense of residents' complaints by grouping related reports, identifying common issues, showing locations and timelines, and suggesting the team responsible for handling each issue.",
      keyHighlight: "Connects fragmented multiple complaints into one unified, trackable issue for rapid municipal resolution.",
      tags: ['Complaint Aggregation', 'Issue Clustering', 'Smart Urban Tech'],
      rotation: '-1.5deg',
      tape: 'tape-top-left',
      illustration: (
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
      ),
      extendedDetails: "Designed to eliminate redundant municipal processing. When residents report identical road damages, leaks, or streetlight failures, StreetSignal clusters them geographically and chronologically to route tasks directly to designated response teams."
    },
    {
      id: 'sih-platform',
      title: 'SIH 2026 — AI-Enabled Learning Platform',
      category: 'AI / Education / Hackathon Project',
      tag: 'Smart India Hackathon',
      description: "An AI-enabled learning platform concept designed to identify competency gaps, recommend personalized training, integrate with the iGOT Karmayogi ecosystem, and generate quizzes and multiple-choice questions from uploaded learning materials.",
      keyHighlight: "Automates quiz generation from lecture notes while aligning skill development with competency frameworks.",
      tags: ['AI Learning', 'iGOT Karmayogi Concept', 'Automated Quiz Gen'],
      rotation: '1.2deg',
      tape: 'tape-top-right',
      illustration: (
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
      ),
      extendedDetails: "Aims to bridge public-service skill gaps by continuously analyzing individual learning histories against ministry standards, generating bite-sized practice MCQs dynamically from any textbook or policy PDF."
    },
    {
      id: 'worldquant-brain',
      title: 'WorldQuant BRAIN',
      category: 'Quantitative Research / Learning',
      tag: 'Exploratory Research',
      description: "A learning journey exploring quantitative research, alpha signals, simulations, and the evaluation of trading strategies using performance metrics.",
      keyHighlight: "Deep dive into financial math, data modeling, alpha generation, and backtesting quantitative signals.",
      tags: ['Alpha Signals', 'Simulations', 'Quantitative Modeling'],
      rotation: '-1deg',
      tape: 'tape-top-center',
      illustration: (
        <svg viewBox="0 0 320 180" className="project-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="320" height="180" fill="#F0F7FF" rx="8" />
          {/* Coordinate axes */}
          <line x1="45" y1="140" x2="275" y2="140" stroke="#19365B" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="45" y1="30" x2="45" y2="140" stroke="#19365B" strokeWidth="1.5" strokeLinecap="round" />
          {/* Performance Sine Wave Curve */}
          <path d="M45 110 C 80 135, 110 50, 150 90 C 190 130, 220 40, 275 55" stroke="#78B5F5" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Benchmark line */}
          <line x1="45" y1="95" x2="275" y2="80" stroke="#A9D1FF" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Highlight Points */}
          <circle cx="150" cy="90" r="5" fill="#FFFFFF" stroke="#19365B" strokeWidth="2" />
          <circle cx="220" cy="40" r="5" fill="#FFFFFF" stroke="#78B5F5" strokeWidth="2" />
          <circle cx="275" cy="55" r="5" fill="#78B5F5" stroke="#19365B" strokeWidth="2" />
          {/* Alpha indicator sticker */}
          <rect x="210" y="105" width="60" height="24" rx="4" fill="#D9EBFF" stroke="#78B5F5" strokeWidth="1" />
          <text x="240" y="121" fill="#19365B" fontSize="11" fontWeight="bold" textAnchor="middle">α = Signal</text>
        </svg>
      ),
      extendedDetails: "Focused on understanding quantitative methodologies: formulating mathematical hypotheses, calculating Sharpe ratios, minimizing turnover, and evaluating backtest simulations on financial datasets."
    }
  ];

  const handleExploreProject = (project) => {
    if (project.id === 'sih-platform') {
      window.open('/SIH_2026_Code_Bilders_AI_Learning_Platform.pdf', '_blank', 'noopener,noreferrer');
    } else if (project.id === 'worldquant-brain') {
      setShowWorldQuantModal(true);
    } else {
      setSelectedProject(project);
    }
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
              Each project is a chapter in my learning journey — from hackathons and system architectures to quantitative research.
            </p>
          </div>
        </ScrollReveal>

        {/* Polaroid Cards Grid */}
        <div className="projects-grid">
          {projects.map((project, idx) => (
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
                  {project.illustration}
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

                  {/* Action Buttons */}
                  <div className="project-actions-row">
                    <button
                      type="button"
                      className="btn-project-view"
                      onClick={() => handleExploreProject(project)}
                      aria-label={`Explore ${project.title}`}
                    >
                      <span>Explore Project</span>
                      <span className="action-icon">✦</span>
                    </button>

                    <div className="project-link-placeholders">
                      {project.id === 'streetsignal' && (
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
                      <a 
                        href="https://github.com/vedikaydv"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-link-icon" 
                        title="GitHub Profile"
                        aria-label="GitHub Profile"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}

          {/* Reusable Placeholder Card: More projects coming soon */}
          <ScrollReveal delay={450} direction="up">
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

      {/* Standard Project Details Modal (for StreetSignal) */}
      {selectedProject && (
        <div className="project-modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div 
            className="project-modal-card paper-card" 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="washi-tape-strip tape-top-center"></div>
            
            <button 
              className="modal-close-btn" 
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              ✕
            </button>

            <div className="modal-header">
              <span className="scrapbook-sticker">✦ {selectedProject.category}</span>
              <h3 id="modal-title" className="modal-title">{selectedProject.title}</h3>
            </div>

            <div className="modal-illustration-container">
              {selectedProject.illustration}
            </div>

            <div className="modal-body">
              <h4 className="modal-subtitle">Project Overview</h4>
              <p className="modal-text">{selectedProject.description}</p>

              <h4 className="modal-subtitle" style={{ marginTop: '16px' }}>Core Innovation & Impact</h4>
              <p className="modal-text">{selectedProject.extendedDetails}</p>

              <div className="modal-tags">
                {selectedProject.tags.map((tag, i) => (
                  <span key={i} className="skill-topic-chip">#{tag}</span>
                ))}
              </div>

              {selectedProject.id === 'streetsignal' && (
                <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    className="btn-project-cert"
                    onClick={() => {
                      setSelectedProject(null);
                      setShowHacktoberfestModal(true);
                    }}
                  >
                    <span className="cert-btn-icon">📜</span>
                    <span>View Hacktoberfest Certificate</span>
                  </button>
                </div>
              )}

              <div className="modal-footer-notice">
                <span className="handwritten">
                  💡 Designed with urban civic engagement and rapid clustering in mind.
                </span>
              </div>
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
