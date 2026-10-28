import React from 'react';
import { PaperAirplane, StarDoodle, SparkleDoodle, CloudDoodle } from './Doodles';

export default function FloatingDecorations() {
  return (
    <div className="floating-decorations-container" aria-hidden="true">
      {/* Background ambient stars */}
      <div className="deco-item deco-star-1 anim-float">
        <StarDoodle size={22} color="#D9EBFF" />
      </div>
      <div className="deco-item deco-star-2 anim-twinkle" style={{ animationDelay: '1s' }}>
        <SparkleDoodle size={24} color="#78B5F5" />
      </div>
      <div className="deco-item deco-star-3 anim-float-reverse" style={{ animationDelay: '2s' }}>
        <StarDoodle size={18} color="#A9D1FF" />
      </div>
      <div className="deco-item deco-star-4 anim-twinkle" style={{ animationDelay: '1.5s' }}>
        <SparkleDoodle size={18} color="#D9EBFF" />
      </div>

      {/* Floating subtle clouds at edges */}
      <div className="deco-item deco-cloud-1 anim-float" style={{ animationDelay: '0.5s' }}>
        <CloudDoodle width={65} height={38} color="#F0F7FF" />
      </div>
      <div className="deco-item deco-cloud-2 anim-float-reverse" style={{ animationDelay: '2.5s' }}>
        <CloudDoodle width={55} height={32} color="#F0F7FF" />
      </div>

      {/* Occasional floating small paper airplanes */}
      <div className="deco-item deco-plane-corner anim-float" style={{ animationDelay: '3s' }}>
        <PaperAirplane width={26} height={26} color="#A9D1FF" />
      </div>
    </div>
  );
}

