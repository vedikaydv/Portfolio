import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle, CloudDoodle, HeartDoodle } from './Doodles';

export default function FunFacts() {
  const facts = [
    {
      title: "Loves Exploring New Things",
      subtitle: "The thrill of discovery",
      description: "Whether it is discovering an unexpected software architecture, learning a new concept, or exploring creative design ideas, I'm energized by the journey into uncharted territories.",
      tag: "CONFIRMED FACT",
      icon: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#19365B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" stroke="#78B5F5" strokeWidth="2"></circle>
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#D9EBFF"></polygon>
        </svg>
      ),
      note: "always looking at things from fresh angles 🧭"
    },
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
      note: "a lifelong learner at heart 💡"
    },
    {
      title: "[Your Favorite Hobby or Interest]",
      subtitle: "Editable scrapbook slot",
      description: "Reserved for your favorite pastime! For instance: reading tech blogs, sketching doodles, listening to podcasts, photography, or your favorite weekend activity.",
      tag: "CUSTOMIZABLE SLOT",
      icon: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#78B5F5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9"></path>
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
        </svg>
      ),
      note: "add what brings you joy in FunFacts.jsx 🎨"
    },
    {
      title: "[Your Favorite Creative Activity]",
      subtitle: "Editable scrapbook slot",
      description: "Another open slot ready for you to share a book recommendation, favorite music playlist while coding, or a personal fun trivia tidbit with visitors.",
      tag: "CUSTOMIZABLE SLOT",
      icon: (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#78B5F5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      ),
      note: "share a piece of your personality ✨"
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
          {facts.map((fact, idx) => {
            const isPlaceholder = fact.tag.includes('CUSTOMIZABLE');
            return (
              <ScrollReveal key={idx} delay={idx * 120} direction="up">
                <div className={`fact-card paper-card ${isPlaceholder ? 'fact-card-placeholder' : ''}`}>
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

                  <div className="fact-footer">
                    <span className="fact-note handwritten">
                      ~ {fact.note}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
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

