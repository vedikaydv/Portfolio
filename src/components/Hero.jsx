import React from 'react';
import { PaperAirplane, StarDoodle, SparkleDoodle, CloudDoodle, CurlyArrow, StampBadge } from './Doodles';

export default function Hero() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Background paper texture & decorative blobs */}
      <div className="hero-bg-blobs" aria-hidden="true">
        <div className="hero-blob blob-1"></div>
        <div className="hero-blob blob-2"></div>
      </div>

      {/* Floating Paper Airplane with flight path */}
      <div className="hero-airplane-track" aria-hidden="true">
        <div className="gliding-airplane">
          <PaperAirplane width={38} height={38} color="#78B5F5" />
          <div className="airplane-trail"></div>
        </div>
      </div>

      {/* Hero Ambient Doodles */}
      <div className="hero-doodles-layer" aria-hidden="true">
        <div className="doodle-item h-cloud-left anim-float">
          <CloudDoodle width={70} height={42} color="#E3EFFF" />
        </div>
        <div className="doodle-item h-cloud-right anim-float-reverse">
          <CloudDoodle width={85} height={48} color="#D9EBFF" />
        </div>
        <div className="doodle-item h-star-top anim-twinkle">
          <StarDoodle size={28} color="#78B5F5" />
        </div>
        <div className="doodle-item h-sparkle-1 anim-twinkle" style={{ animationDelay: '0.8s' }}>
          <SparkleDoodle size={26} color="#A9D1FF" />
        </div>
        <div className="doodle-item h-sparkle-2 anim-twinkle" style={{ animationDelay: '1.6s' }}>
          <SparkleDoodle size={20} color="#78B5F5" />
        </div>
      </div>

      <div className="hero-container section-container">
        {/* Scrapbook Note 1 (Left floating card) */}
        <aside className="hero-scrap-card scrap-left desktop-only" aria-hidden="true">
          <div className="washi-tape-strip tape-top-center"></div>
          <div className="scrap-inner">
            <span className="scrap-tag handwritten">✦ quick note</span>
            <p className="scrap-text handwritten">
              "Curiosity is the engine of achievement."
            </p>
            <div className="scrap-doodle-row">
              <StarDoodle size={16} color="#78B5F5" />
              <span className="scrap-code-symbol">&lt;coder /&gt;</span>
            </div>
          </div>
        </aside>

        {/* Central Content */}
        <div className="hero-main-content">
          {/* Introductory label pill */}
          <div className="hero-tag-wrapper">
            <div className="hero-pill-tag">
              <SparkleDoodle size={16} color="#78B5F5" />
              <span>HELLO THERE! ✦ WELCOME TO MY LITTLE CORNER</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-name">Vedika Yadav<span className="handwritten-accent">.</span></span>
          </h1>

          {/* Supporting Headline */}
          <p className="hero-subtitle">
            Computer Science Student <span className="bullet-dot">•</span> Aspiring Developer <span className="bullet-dot">•</span> Curious Explorer
          </p>

          {/* Introduction paragraph */}
          <p className="hero-description">
            I love exploring new ideas, learning new things, and turning curiosity into creativity. 
            I'm on a journey to discover, build, and grow — one project at a time.
          </p>

          {/* Action Buttons */}
          <div className="hero-actions">
            <a
              href="#projects"
              className="btn-primary hero-btn-main"
              onClick={(e) => scrollTo(e, 'projects')}
            >
              <span>Explore My World</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>

            <a
              href="#contact"
              className="btn-secondary hero-btn-sub"
              onClick={(e) => scrollTo(e, 'contact')}
            >
              <PaperAirplane width={18} height={18} color="#19365B" />
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Cute Scrapbook Hand-drawn Stamp Badge */}
          <div className="hero-stamp-wrapper">
            <StampBadge label="ALWAYS CURIOUS" className="anim-float" />
          </div>
        </div>

        {/* Scrapbook Note 2 (Right floating Polaroid card) */}
        <aside className="hero-scrap-card scrap-right desktop-only" aria-hidden="true">
          <div className="pushpin"></div>
          <div className="polaroid-mini">
            <div className="polaroid-illustration">
              <div className="laptop-graphic">
                <div className="screen-frame">
                  <span className="code-line line-short"></span>
                  <span className="code-line line-long"></span>
                  <span className="code-line line-mid"></span>
                  <div className="screen-star">✦</div>
                </div>
                <div className="laptop-base"></div>
              </div>
            </div>
            <p className="polaroid-caption handwritten">
              Learning, creating & dreaming in pastel blue 💙
            </p>
          </div>
        </aside>
      </div>

      {/* Scroll Down Indicator with animated arrow */}
      <div className="scroll-down-container">
        <a 
          href="#about" 
          className="scroll-indicator-link"
          onClick={(e) => scrollTo(e, 'about')}
          aria-label="Scroll down to About section"
        >
          <span className="scroll-text handwritten">scroll down to explore</span>
          <div className="scroll-arrow-anim">
            <CurlyArrow width={32} height={24} color="#78B5F5" />
          </div>
        </a>
      </div>

      {/* Soft Wave Divider at the bottom */}
      <div className="hero-bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
          <path 
            d="M0,40 C320,80 500,0 800,45 C1100,90 1280,20 1440,50 L1440,80 L0,80 Z" 
            fill="#F0F7FF"
          />
        </svg>
      </div>
    </section>
  );
}

