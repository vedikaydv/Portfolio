import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle, CloudDoodle } from './Doodles';

export default function FunFacts() {
  const facts = [
    {
      title: "Enjoys Learning & Discovering Ideas",
      subtitle: "Curiosity in motion",
      description: "I find genuine joy in diving deep into how things work behind the scenes, connecting different ideas, and transforming curious questions into practical understanding.",
      tag: "CONFIRMED FACT",
      icon: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#19365B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
        </svg>
      ),
      hobbies: null,
      note: "a lifelong learner at heart 💡"
    },
    {
      title: "Favourite Hobbies & Interests",
      subtitle: "Beyond the screen",
      description: "When I step away from code and study notes, I love activities that bring rhythm, energy, and joy into my everyday life.",
      tag: "HOBBIES & JOY",
      icon: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#19365B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" stroke="#78B5F5" strokeWidth="2"></circle>
          <path d="M8 12a4 4 0 0 0 8 0" stroke="#19365B" strokeWidth="1.8" strokeLinecap="round"></path>
          <circle cx="9" cy="9" r="1" fill="#19365B"></circle>
          <circle cx="15" cy="9" r="1" fill="#19365B"></circle>
        </svg>
      ),
      hobbies: [
        { label: "Playing Basketball", icon: "🏀" },
        { label: "Dancing", icon: "💃" },
        { label: "Listening to Music", icon: "🎧" }
      ],
      note: "energy, rhythm & creativity ✨"
    }
  ];

  return (
    <section id="fun-facts" className="section-wrapper fun-facts-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>PERSONALITY & SPARK</span>
            </div>
            <h2 className="section-title">
              Beyond the Code ✦
              <span className="title-doodle" aria-hidden="true">
                <SparkleDoodle size={24} color="#78B5F5" />
              </span>
            </h2>
            <p className="section-subtitle">
              A little glimpse into what inspires me, keeps me motivated, and fuels my creative drive every day.
            </p>
          </div>
        </ScrollReveal>

        {/* Fun Facts Cards Grid */}
        <div className="fun-facts-grid">
          {facts.map((fact, idx) => (
            <ScrollReveal key={idx} delay={idx * 150} direction="up">
              <div className="fact-card paper-card">
                <div className="washi-tape-strip tape-top-center"></div>

                <div className="fact-top-row">
                  <div className="fact-icon-wrapper">
                    {fact.icon}
                  </div>
                  <span className="fact-tag scrapbook-sticker">
                    ✦ {fact.tag}
                  </span>
                </div>

                <h3 className="fact-title">{fact.title}</h3>
                <span className="fact-subtitle handwritten">{fact.subtitle}</span>
                <p className="fact-description">{fact.description}</p>

                {/* Hobbies list if present */}
                {fact.hobbies && (
                  <div className="fact-hobbies-list">
                    {fact.hobbies.map((hobby, hIdx) => (
                      <span key={hIdx} className="fact-hobby-pill">
                        <span className="hobby-emoji">{hobby.icon}</span>
                        <span className="hobby-text">{hobby.label}</span>
                      </span>
                    ))}
                  </div>
                )}

                <div className="fact-footer">
                  <span className="fact-note handwritten">
                    ~ {fact.note}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Cute Scrapbook Doodles Banner */}
        <ScrollReveal delay={300}>
          <div className="scrapbook-doodle-banner">
            <div className="banner-cloud-doodle anim-float">
              <CloudDoodle width={55} height={32} color="#D9EBFF" />
            </div>
            <div className="banner-text-centered handwritten">
              <span>"Stay curious, keep tinkering, and never lose your sense of wonder." 💙</span>
            </div>
            <div className="banner-star-doodle anim-twinkle">
              <StarDoodle size={22} color="#78B5F5" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
