import React, { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('INITIALIZING QUANTUM ENGINE');
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const phases = [
      { threshold: 0, label: 'INITIALIZING QUANTUM ENGINE' },
      { threshold: 28, label: 'SYNTHESIZING SMART CITY 2050' },
      { threshold: 60, label: 'CALIBRATING FUTURE MUSEUM GALLERIES' },
      { threshold: 88, label: 'ENGAGING HOLOGRAPHIC INTERFACE' },
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + Math.random() * 14 + 6);
        const currentPhase = [...phases].reverse().find((p) => next >= p.threshold);
        if (currentPhase) setPhase(currentPhase.label);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setExiting(true);
            setTimeout(() => onComplete?.(), 650);
          }, 260);
        }
        return next;
      });
    }, 95);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'radial-gradient(circle at 50% 45%, #0c1b42 0%, #040711 72%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        opacity: exiting ? 0 : 1,
        transform: exiting ? 'scale(1.04)' : 'scale(1)',
        transition: 'opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s ease',
        pointerEvents: exiting ? 'none' : 'auto',
      }}
    >
      {/* Animated Geometric NovaCraft Mark */}
      <div style={{ position: 'relative', width: 108, height: 108, marginBottom: '2rem' }}>
        <svg viewBox="0 0 120 120" width="108" height="108" style={{ overflow: 'visible' }}>
          <defs>
            <linearGradient id="novaLoaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f0ff" />
              <stop offset="50%" stopColor="#2979ff" />
              <stop offset="100%" stopColor="#ff2e93" />
            </linearGradient>
          </defs>
          <polygon
            points="60,8 106,34 106,86 60,112 14,86 14,34"
            fill="rgba(0, 240, 255, 0.06)"
            stroke="url(#novaLoaderGrad)"
            strokeWidth="2.5"
          />
          <polygon
            points="60,24 91,42 91,78 60,96 29,78 29,42"
            fill="none"
            stroke="rgba(157, 78, 221, 0.6)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 60 60"
              to="360 60 60"
              dur="10s"
              repeatCount="indefinite"
            />
          </polygon>
          <path
            d="M44 76 V44 L76 76 V44"
            fill="none"
            stroke="#00f0ff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div
        className="font-display"
        style={{
          fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)',
          fontWeight: 800,
          letterSpacing: '0.32em',
          color: '#ffffff',
          textShadow: '0 0 28px rgba(0, 240, 255, 0.45)',
          marginBottom: '0.45rem',
          paddingLeft: '0.32em',
        }}
      >
        NOVACRAFT
      </div>
      <div
        className="font-mono"
        style={{
          fontSize: '0.78rem',
          letterSpacing: '0.2em',
          color: '#00f0ff',
          marginBottom: '2.2rem',
          textTransform: 'uppercase',
        }}
      >
        Designing Tomorrow, Today
      </div>

      {/* Progress Bar */}
      <div
        style={{
          width: 'min(360px, 86vw)',
          height: 4,
          background: 'rgba(255, 255, 255, 0.08)',
          borderRadius: 999,
          overflow: 'hidden',
          marginBottom: '0.9rem',
          boxShadow: 'inset 0 0 10px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            width: `${Math.round(progress)}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #00f0ff, #2979ff, #ff2e93)',
            boxShadow: '0 0 18px rgba(0, 240, 255, 0.8)',
            transition: 'width 0.14s ease-out',
          }}
        />
      </div>

      <div
        className="font-mono"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: 'min(360px, 86vw)',
          fontSize: '0.68rem',
          letterSpacing: '0.12em',
          color: '#8aa0c8',
        }}
      >
        <span>{phase}</span>
        <span style={{ color: '#00f0ff' }}>{Math.round(progress)}%</span>
      </div>
    </div>
  );
}
