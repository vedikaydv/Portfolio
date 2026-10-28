import React from 'react';
import { PaperAirplane, StarDoodle, HeartDoodle } from './Doodles';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="portfolio-footer">
      {/* Decorative Wave Divider at Footer Top */}
      <div className="footer-top-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none">
          <path 
            d="M0,20 C360,50 720,0 1080,35 C1260,50 1380,20 1440,30 L1440,60 L0,60 Z" 
            fill="#F0F7FF"
          />
        </svg>
      </div>

      <div className="footer-inner-content">
        <div className="section-container">
          <div className="footer-main-row">
            {/* Left brand & tagline */}
            <div className="footer-brand-col">
              <div className="footer-brand-title">
                <PaperAirplane width={22} height={22} color="#78B5F5" />
                <span>Vedika Yadav</span>
              </div>
              <p className="footer-tagline">
                Computer Science Student • Aspiring Developer • Curious Explorer
              </p>
            </div>

            {/* Middle quote */}
            <div className="footer-center-quote">
              <p className="footer-heart-msg">
                Made with curiosity and a little bit of blue. 💙
              </p>
              <span className="footer-year-tag handwritten">
                © {currentYear} Vedika Yadav • All rights reserved
              </span>
            </div>

            {/* Right Back to Top button */}
            <div className="footer-action-col">
              <button
                type="button"
                className="back-to-top-btn"
                onClick={scrollToTop}
                aria-label="Back to top of the page"
              >
                <span>Back to Top</span>
                <span className="top-arrow-icon" aria-hidden="true">↑</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

