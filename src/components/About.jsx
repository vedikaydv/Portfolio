import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle, PaperClip, HeartDoodle } from './Doodles';

export default function About() {
  const cards = [
    {
      title: "Curious Mind",
      description: "Always excited to explore and discover something new.",
      tag: "✦ Exploration",
      rotation: "-1.5deg",
      tapeColor: "tape-top-left",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="18" cy="18" r="14" fill="#D9EBFF" stroke="#78B5F5" strokeWidth="2" strokeDasharray="3 3"/>
          <path d="M18 10V18L23 21" stroke="#19365B" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="18" cy="18" r="2.5" fill="#19365B"/>
        </svg>
      ),
      note: "always asking 'why?' & 'how?'"
    },
    {
      title: "Always Learning",
      description: "Interested in developing new skills and improving continuously.",
      tag: "✦ Growth",
      rotation: "1.2deg",
      tapeColor: "tape-top-center",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="7" y="6" width="22" height="24" rx="3" fill="#D9EBFF" stroke="#78B5F5" strokeWidth="2"/>
          <line x1="12" y1="12" x2="24" y2="12" stroke="#19365B" strokeWidth="2" strokeLinecap="round"/>
          <line x1="12" y1="17" x2="24" y2="17" stroke="#19365B" strokeWidth="2" strokeLinecap="round"/>
          <line x1="12" y1="22" x2="19" y2="22" stroke="#78B5F5" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      note: "one line of code at a time 📖"
    },
    {
      title: "Creative Explorer",
      description: "Enjoys experimenting with ideas and finding new ways to approach problems.",
      tag: "✦ Creativity",
      rotation: "-1deg",
      tapeColor: "tape-top-right",
      icon: (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 6C12.5 6 8 10.5 8 16C8 19.5 9.8 22.5 12.6 24.3C13.5 24.9 14 26 14 27.1V28C14 29.1 14.9 30 16 30H20C21.1 30 22 29.1 22 28V27.1C22 26 22.5 24.9 23.4 24.3C26.2 22.5 28 19.5 28 16C28 10.5 23.5 6 18 6Z" fill="#D9EBFF" stroke="#78B5F5" strokeWidth="2"/>
          <line x1="15" y1="26" x2="21" y2="26" stroke="#19365B" strokeWidth="1.5"/>
          <line x1="16" y1="29" x2="20" y2="29" stroke="#19365B" strokeWidth="1.5"/>
        </svg>
      ),
      note: "connecting dots in new ways 💡"
    }
  ];

  return (
    <section id="about" className="section-wrapper about-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>WHO I AM</span>
            </div>
            <h2 className="section-title">
              A Little About Me
              <span className="title-doodle" aria-hidden="true">
                <SparkleDoodle size={24} color="#78B5F5" />
              </span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Story Intro Card */}
        <ScrollReveal delay={100}>
          <div className="about-intro-paper paper-card graph-paper-pattern">
            <div className="washi-tape-strip tape-top-center"></div>
            <div className="paper-clip-badge" aria-hidden="true">
              <PaperClip size={22} color="#78B5F5" />
            </div>

            <div className="about-intro-content">
              <p className="about-lead-text">
                I'm <strong>Vedika Yadav</strong>, a first-year B.Tech Computer Science student at Newton School of Technology (D.Y. Patil College of Engineering), expected to graduate in 2030. My technical focus is full-stack web development and AI, and I enjoy turning ideas into working projects. I've built StreetSignal, a complaint-aggregation platform made at a hackathon, and I contribute to open-source work through the S&AI-Projects repository. I'm building my skills step by step and aiming to grow into a well-rounded full-stack and AI developer.
              </p>

              <div className="about-sticky-note handwritten">
                <HeartDoodle size={16} color="#78B5F5" />
                <span>"Turning curiosity into creations, one step at a time."</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* 3 Scrapbook Characteristic Cards */}
        <div className="about-cards-grid">
          {cards.map((card, idx) => (
            <ScrollReveal key={idx} delay={200 + idx * 120} direction="up">
              <div 
                className="about-scrap-card paper-card"
                style={{ '--card-rotate': card.rotation }}
              >
                <div className={`washi-tape-strip ${card.tapeColor}`}></div>
                
                <div className="scrap-card-header">
                  <div className="scrap-icon-circle">
                    {card.icon}
                  </div>
                  <span className="scrapbook-sticker">{card.tag}</span>
                </div>

                <h3 className="scrap-card-title">{card.title}</h3>
                <p className="scrap-card-desc">{card.description}</p>

                <div className="scrap-card-footer">
                  <span className="scrap-annotation handwritten">
                    ~ {card.note}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

