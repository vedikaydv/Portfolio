import React, { useEffect, useState } from 'react';
import { PaperAirplane, StarDoodle, SparkleDoodle } from './Doodles';

export default function LoadingScreen({ onFinish }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // If user prefers reduced motion, skip delay
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onFinish();
      return;
    }

    // Short, elegant 800ms loading duration
    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(onFinish, 400); // Wait for fade-out transition
    }, 750);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`loading-overlay ${fading ? 'is-fading-out' : ''}`} aria-hidden="true">
      <div className="loading-card paper-card">
        <div className="washi-tape-strip tape-top-center"></div>

        <div className="loading-plane-anim anim-float">
          <PaperAirplane width={44} height={44} color="#78B5F5" />
        </div>

        <div className="loading-text-group">
          <h2 className="loading-title">Vedika Yadav</h2>
          <p className="loading-sub handwritten">Opening the scrapbook ✦</p>
        </div>

        <div className="loading-progress-track">
          <div className="loading-progress-bar"></div>
        </div>

        <div className="loading-doodles">
          <StarDoodle size={16} color="#78B5F5" />
          <SparkleDoodle size={18} color="#A9D1FF" />
          <StarDoodle size={14} color="#D9EBFF" />
        </div>
      </div>
    </div>
  );
}

