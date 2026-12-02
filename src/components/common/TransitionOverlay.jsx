import React from 'react';

export default function TransitionOverlay({ active, label }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9990,
        pointerEvents: active ? 'auto' : 'none',
        opacity: active ? 1 : 0,
        background:
          'radial-gradient(circle at 50% 50%, rgba(0, 240, 255, 0.18) 0%, rgba(4, 7, 17, 0.96) 68%)',
        backdropFilter: active ? 'blur(14px)' : 'blur(0px)',
        transition: 'opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        className="font-mono"
        style={{
          color: '#00f0ff',
          fontSize: '0.78rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          textShadow: '0 0 20px rgba(0, 240, 255, 0.7)',
        }}
      >
        {label || 'TRANSITIONING SECTOR'}
      </div>
    </div>
  );
}
