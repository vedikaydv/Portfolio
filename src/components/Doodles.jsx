import React from 'react';

// Cute, lightweight SVG doodles for the scrapbook aesthetic
export function PaperAirplane({ className = '', width = 32, height = 32, color = '#78B5F5' }) {
  return (
    <svg 
      className={className} 
      width={width} 
      height={height} 
      viewBox="0 0 32 32" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path 
        d="M3 13.5L29 3L18 29L14 18.5L3 13.5Z" 
        fill={color} 
        stroke="#19365B" 
        strokeWidth="1.5" 
        strokeLinejoin="round" 
      />
      <path 
        d="M14 18.5L29 3" 
        stroke="#19365B" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
      />
      <path 
        d="M14 18.5L18 22.5L29 3" 
        fill="#D9EBFF" 
        stroke="#19365B" 
        strokeWidth="1.5" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

export function FlightPath({ className = '' }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 240 60" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path 
        d="M4 45 C 50 10, 110 70, 170 30 C 190 15, 215 25, 236 12" 
        stroke="#A9D1FF" 
        strokeWidth="2" 
        strokeDasharray="5 5" 
        strokeLinecap="round" 
      />
      <circle cx="236" cy="12" r="3" fill="#78B5F5" />
    </svg>
  );
}

export function StarDoodle({ className = '', size = 24, color = '#78B5F5', filled = true }) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill={filled ? color : 'none'} 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path 
        d="M12 2L14.2 8.8L21 11L14.2 13.2L12 20L9.8 13.2L3 11L9.8 8.8L12 2Z" 
        fill={filled ? color : 'none'} 
        stroke="#19365B" 
        strokeWidth="1.5" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

export function SparkleDoodle({ className = '', size = 20, color = '#A9D1FF' }) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path 
        d="M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4" 
        stroke={color} 
        strokeWidth="2" 
        strokeLinecap="round" 
      />
      <circle cx="12" cy="12" r="2.5" fill="#78B5F5" />
    </svg>
  );
}

export function CloudDoodle({ className = '', width = 50, height = 30, color = '#D9EBFF' }) {
  return (
    <svg 
      className={className} 
      width={width} 
      height={height} 
      viewBox="0 0 50 30" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path 
        d="M14 26H37C42 26 46 22 46 17C46 12.3 42.5 8.5 38 8.1C36.8 4.5 33.3 2 29.2 2C24.5 2 20.7 5.2 19.7 9.5C18.6 9.2 17.4 9 16.2 9C10.6 9 6 13.5 6 19.1C6 23 9.1 26 14 26Z" 
        fill={color} 
        stroke="#78B5F5" 
        strokeWidth="1.5" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

export function CurlyArrow({ className = '', width = 60, height = 40, color = '#78B5F5' }) {
  return (
    <svg 
      className={className} 
      width={width} 
      height={height} 
      viewBox="0 0 60 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path 
        d="M5 32 C 15 10, 38 8, 48 24 C 52 29, 53 32, 53 32" 
        stroke={color} 
        strokeWidth="2" 
        strokeDasharray="4 3" 
        strokeLinecap="round" 
      />
      <path 
        d="M44 32 L 54 33 L 53 23" 
        stroke={color} 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

export function PaperClip({ className = '', size = 26, color = '#78B5F5' }) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size * 1.5} 
      viewBox="0 0 20 30" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path 
        d="M6 10 V 22 C 6 25.5 8.5 27 10.5 27 C 12.5 27 15 25.5 15 22 V 7 C 15 4 13 2 10.5 2 C 8 2 6 4 6 7 V 20 C 6 21.5 7.5 22.5 8.5 22.5 C 9.5 22.5 11 21.5 11 20 V 9" 
        stroke={color} 
        strokeWidth="2.2" 
        strokeLinecap="round" 
      />
    </svg>
  );
}

export function StampBadge({ label = "EXPLORE", className = "" }) {
  return (
    <div className={`scrapbook-stamp ${className}`} style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '6px 14px',
      border: '2px dashed #78B5F5',
      borderRadius: '8px',
      color: '#19365B',
      background: 'rgba(240, 247, 255, 0.9)',
      fontFamily: 'var(--font-hand)',
      fontSize: '1rem',
      fontWeight: 'bold',
      letterSpacing: '1px',
      transform: 'rotate(-4deg)',
      boxShadow: '0 2px 6px rgba(25, 54, 91, 0.06)'
    }}>
      <span>✦ {label} ✦</span>
    </div>
  );
}

export function HeartDoodle({ size = 22, color = '#78B5F5' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="#19365B" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  );
}

