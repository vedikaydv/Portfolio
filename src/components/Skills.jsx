import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle } from './Doodles';

export default function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      badge: "✦ CORE LANGUAGE",
      tapeColor: "tape-top-left",
      items: [
        {
          name: "Python",
          status: "Currently Learning",
          description: "Applied in building topological sorting algorithms, cycle detection, automated security checkers, and typed tool dispatch systems.",
          proofLabel: "Proof: S&AI PR #62 (Python Topological Orderer) ↗",
          proofUrl: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/62",
          icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#78B5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a5 5 0 0 0-5 5v3h10V7a5 5 0 0 0-5-5z"></path>
              <path d="M12 22a5 5 0 0 0 5-5v-3H7v3a5 5 0 0 0 5 5z"></path>
              <circle cx="9" cy="5" r="1" fill="#19365B"></circle>
              <circle cx="15" cy="19" r="1" fill="#19365B"></circle>
            </svg>
          )
        }
      ]
    },
    {
      category: "Web Development",
      badge: "✦ FRONTEND STACK",
      tapeColor: "tape-top-center",
      items: [
        {
          name: "HTML",
          status: "Applied in Projects & PRs",
          description: "Semantic page structuring, accessible landmarks, form elements, and keyboard-focusable ARIA button controls.",
          proofLabel: "Proof: S&AI PR #61 (Accessible Terrarium HTML) ↗",
          proofUrl: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/61",
          icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#78B5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          )
        },
        {
          name: "CSS",
          status: "Applied in Projects & PRs",
          description: "Responsive layouts, CSS variables, high-contrast accessibility focus rings, and reduced-motion user preferences.",
          proofLabel: "Proof: S&AI PR #69 (Responsive Canvas & Focus CSS) ↗",
          proofUrl: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/69",
          icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#78B5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4l2 16 6 2 6-2 2-16H4z"></path>
            </svg>
          )
        },
        {
          name: "JavaScript",
          status: "Applied in Projects & PRs",
          description: "Client-side routing, DOM manipulation, closure-based event handlers, keyboard navigation, and secure state handling.",
          proofLabel: "Proof: S&AI PR #64 (SPA Route Navigation) ↗",
          proofUrl: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pull/64",
          icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#78B5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"></rect>
              <path d="M16 8v8"></path>
              <path d="M12 12v4"></path>
            </svg>
          )
        }
      ]
    },
    {
      category: "Tools",
      badge: "✦ VERSION CONTROL",
      tapeColor: "tape-top-right",
      items: [
        {
          name: "Git",
          status: "Applied in All Contributions",
          description: "Feature-branching workflows (student/<URN>/<Task>), clean atomic commits, diff auditing, and sparse checkouts.",
          proofLabel: "Proof: 10 Merged PR Branches on GitHub ↗",
          proofUrl: "https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pulls?q=is%3Apr+author%3Avedikaydv",
          icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#78B5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="18" cy="18" r="3"></circle>
              <circle cx="6" cy="6" r="3"></circle>
              <path d="M6 9v12"></path>
              <path d="M18 9a9 9 0 0 0-9 9"></path>
            </svg>
          )
        },
        {
          name: "GitHub",
          status: "Applied in All Contributions",
          description: "Open-source pull requests, issue linking (Fixes #...), markdown documentation, and automated regression suites.",
          proofLabel: "Proof: GitHub Profile @vedikaydv ↗",
          proofUrl: "https://github.com/vedikaydv",
          icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          )
        }
      ]
    }
  ];

  const learningNextUp = [
    {
      title: "More Programming Languages",
      description: "Broadening programmatic fluency with additional systems and application languages."
    },
    {
      title: "Deeper Full-Stack Skills",
      description: "Advancing backend frameworks, asynchronous API architectures, and database design."
    },
    {
      title: "AI/ML Fundamentals",
      description: "Exploring machine learning model fundamentals, data pipelines, and intelligent applications."
    }
  ];

  return (
    <section id="skills" className="section-wrapper skills-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>TECHNICAL TOOLKIT</span>
            </div>
            <h2 className="section-title">
              Skills
              <span className="title-doodle" aria-hidden="true">
                <SparkleDoodle size={24} color="#78B5F5" />
              </span>
            </h2>
            <p className="section-subtitle">
              Technologies substantiated by real code across my projects and verified pull requests.
            </p>
          </div>
        </ScrollReveal>

        {/* Categorized Applied Skills Grid */}
        <div className="skills-category-grid">
          {skillCategories.map((cat, idx) => (
            <ScrollReveal key={idx} delay={idx * 120} direction="up">
              <div className="skills-category-card paper-card">
                <div className={`washi-tape-strip ${cat.tapeColor}`}></div>

                <div className="category-card-header">
                  <h3 className="category-title">{cat.category}</h3>
                  <span className="scrapbook-sticker">{cat.badge}</span>
                </div>

                <div className="category-skills-list">
                  {cat.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="skill-entry-card">
                      <div className="skill-entry-top">
                        <div className="skill-icon-pill">
                          {item.icon}
                        </div>
                        <div className="skill-meta">
                          <h4 className="skill-title-text">{item.name}</h4>
                          <span className="skill-status-tag handwritten">
                            ~ {item.status}
                          </span>
                        </div>
                      </div>

                      <p className="skill-entry-desc">{item.description}</p>

                      {item.proofUrl && (
                        <div className="skill-proof-wrapper">
                          <a
                            href={item.proofUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="skill-proof-link"
                          >
                            <span>{item.proofLabel}</span>
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Currently Learning / Next Up Section (No Links, as specified) */}
        <ScrollReveal delay={300}>
          <div className="learning-radar-container paper-card graph-paper-pattern">
            <div className="washi-tape-strip tape-top-center"></div>

            <div className="radar-header">
              <span className="radar-badge handwritten">✦ on my radar</span>
              <h3 className="radar-title">Currently Learning / Next Up</h3>
              <p className="radar-subtext">
                Areas I am actively studying and preparing to integrate into future full-stack and AI projects.
              </p>
            </div>

            <div className="radar-chips-grid">
              {learningNextUp.map((item, idx) => (
                <div key={idx} className="radar-chip-card">
                  <div className="radar-chip-top">
                    <span className="chip-bullet">🎯</span>
                    <strong className="chip-name">{item.title}</strong>
                  </div>
                  <span className="chip-focus">{item.description}</span>
                </div>
              ))}
            </div>

            <div className="radar-footer-note handwritten">
              <span>💡 Every skill listed above is backed by tangible project code or pull request proofs.</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
