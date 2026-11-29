import React, { useState, useEffect } from 'react';
import { PaperAirplane, StarDoodle } from './Doodles';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'contributions', label: 'Open Source' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'fun-facts', label: 'Beyond the Code' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current section
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPos = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -75;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand Logo */}
        <a 
          href="#home" 
          className="navbar-brand"
          onClick={(e) => scrollToSection(e, 'home')}
          aria-label="Vedika Yadav - Back to top"
        >
          <div className="brand-icon-wrapper anim-float">
            <PaperAirplane width={22} height={22} color="#78B5F5" />
          </div>
          <span className="brand-text">
            Vedika<span className="brand-dot">.</span>
          </span>
          <span className="brand-badge handwritten">portfolio</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="navbar-nav desktop-only" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id} className="nav-item">
                  <a
                    href={`#${link.id}`}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => scrollToSection(e, link.id)}
                  >
                    {link.label}
                    {isActive && (
                      <span className="active-dot" aria-hidden="true">
                        <StarDoodle size={10} color="#78B5F5" />
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right CTA button */}
        <div className="navbar-action desktop-only">
          <a
            href="#contact"
            className="navbar-cta-btn"
            onClick={(e) => scrollToSection(e, 'contact')}
          >
            <span>Say Hello</span>
            <span className="btn-sparkle">✦</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
        >
          <span className="hamburger-line line-1"></span>
          <span className="hamburger-line line-2"></span>
          <span className="hamburger-line line-3"></span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
        <ul className="mobile-nav-list">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id} className="mobile-nav-item">
                <a
                  href={`#${link.id}`}
                  className={`mobile-nav-link ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                >
                  <span className="mobile-link-text">{link.label}</span>
                  {isActive && <StarDoodle size={14} color="#78B5F5" />}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mobile-drawer-footer">
          <a
            href="#contact"
            className="btn-primary"
            style={{ width: '100%' }}
            onClick={(e) => scrollToSection(e, 'contact')}
          >
            <span>Let's Connect ✦</span>
          </a>
        </div>
      </div>
    </header>
  );
}
