import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Cpu } from 'lucide-react';
import { DESIGN_PROCESS } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

function ProcessDiagram({ type, color }) {
  return (
    <div
      style={{
        borderRadius: 18,
        border: `1px solid ${color}44`,
        background: `radial-gradient(circle at 50% 45%, ${color}18 0%, rgba(4, 7, 17, 0.92) 78%)`,
        padding: '1.2rem',
      }}
    >
      <svg viewBox="0 0 320 190" width="100%" style={{ display: 'block' }}>
        <defs>
          <pattern id={`proc-grid-${type}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke={color} strokeOpacity="0.1" />
          </pattern>
        </defs>
        <rect width="320" height="190" fill={`url(#proc-grid-${type})`} rx="10" />
        {type === 'discover' && (
          <g>
            <circle cx="160" cy="95" r="56" fill="none" stroke={color} strokeDasharray="5 4" />
            <circle cx="160" cy="95" r="28" fill={`${color}22`} stroke={color} strokeWidth="2" />
            <circle cx="208" cy="64" r="7" fill="#ff2e93" />
            <circle cx="114" cy="126" r="6" fill="#00ffa3" />
            <line x1="160" y1="26" x2="160" y2="164" stroke={color} strokeOpacity="0.35" />
            <line x1="90" y1="95" x2="230" y2="95" stroke={color} strokeOpacity="0.35" />
          </g>
        )}
        {type === 'imagine' && (
          <g>
            <polygon points="160,26 232,146 88,146" fill={`${color}14`} stroke={color} strokeWidth="2" />
            <circle cx="160" cy="98" r="32" fill="none" stroke="#ff2e93" strokeWidth="1.6" />
            <path d="M88 146 Q160 40 232 146" fill="none" stroke="#00ffa3" strokeDasharray="4 4" />
          </g>
        )}
        {type === 'design' && (
          <g>
            <rect x="64" y="42" width="192" height="106" rx="12" fill={`${color}10`} stroke={color} strokeWidth="1.8" />
            <rect x="82" y="60" width="70" height="70" rx="8" fill={`${color}22`} stroke={color} />
            <line x1="168" y1="68" x2="236" y2="68" stroke="#ff2e93" strokeWidth="3" />
            <line x1="168" y1="88" x2="220" y2="88" stroke="#e2e8f0" strokeOpacity="0.6" strokeWidth="2" />
            <line x1="168" y1="108" x2="232" y2="108" stroke={color} strokeOpacity="0.8" strokeWidth="2" />
          </g>
        )}
        {type === 'develop' && (
          <g>
            <polygon points="160,30 218,62 218,128 160,160 102,128 102,62" fill={`${color}18`} stroke={color} strokeWidth="2" />
            <path d="M132 95 L148 80 M132 95 L148 110 M188 95 L172 80 M188 95 L172 110 M164 74 L156 116" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}
        {type === 'experience' && (
          <g>
            <ellipse cx="160" cy="95" rx="88" ry="38" fill="none" stroke={color} strokeWidth="1.8" />
            <ellipse cx="160" cy="95" rx="54" ry="22" fill={`${color}22`} stroke="#00f0ff" strokeWidth="1.5" />
            <circle cx="160" cy="95" r="14" fill={color} />
            <circle cx="242" cy="84" r="6" fill="#00ffa3" />
          </g>
        )}
      </svg>
    </div>
  );
}

export default function ProcessPage({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const activeStage = DESIGN_PROCESS[activeIndex];

  return (
    <div ref={pageRef} className="page-section cyber-grid-bg" style={{ minHeight: '100vh' }}>
      <div className="container-max">
        {/* Heading */}
        <div style={{ maxWidth: 740, marginBottom: '3rem' }}>
          <div className="hud-badge" style={{ marginBottom: '0.9rem' }}>
            <Cpu size={13} />
            CREATIVE DESIGN WORKFLOW
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.9rem, 4vw, 3.1rem)', marginBottom: '0.85rem' }}>
            From Concept to <span className="gradient-text-cyan">Living 3D World</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Every NovaCraft experience passes through five calibrated phases—balancing artistic
            originality with real-time 60fps engineering precision.
          </p>
        </div>

        {/* Interactive Horizontal Stage Selector */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: '0.85rem',
            marginBottom: '2rem',
          }}
        >
          {DESIGN_PROCESS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="process-card"
                style={{
                  padding: '1.1rem',
                  borderRadius: 18,
                  border: `1px solid ${isActive ? item.color : 'rgba(255,255,255,0.1)'}`,
                  background: isActive ? `${item.color}1c` : 'rgba(8, 15, 34, 0.72)',
                  color: '#fff',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: isActive ? `0 0 24px ${item.color}28` : 'none',
                }}
              >
                <div
                  className="font-display"
                  style={{ fontSize: '1.3rem', fontWeight: 800, color: item.color }}
                >
                  {item.step}
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, marginTop: '0.25rem' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  {item.tagline}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Deep-Dive Spotlight */}
        <div
          className="glass-panel-strong"
          style={{
            borderRadius: 24,
            padding: '2rem',
            borderColor: `${activeStage.color}55`,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            alignItems: 'center',
            marginBottom: '3.5rem',
          }}
        >
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                color: activeStage.color,
                letterSpacing: '0.16em',
                marginBottom: '0.5rem',
              }}
            >
              PHASE {activeStage.step} // ACTIVE INSPECTION
            </div>
            <h2 className="font-display" style={{ fontSize: '2rem', marginBottom: '0.65rem' }}>
              {activeStage.step} – {activeStage.title}
            </h2>
            <p style={{ color: '#ffffff', fontSize: '1.02rem', marginBottom: '0.75rem' }}>
              {activeStage.tagline}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.68, marginBottom: '1.3rem' }}>
              {activeStage.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
              {activeStage.deliverables.map((d) => (
                <span
                  key={d}
                  className="font-mono"
                  style={{
                    padding: '0.35rem 0.72rem',
                    borderRadius: 999,
                    background: `${activeStage.color}16`,
                    border: `1px solid ${activeStage.color}44`,
                    color: activeStage.color,
                    fontSize: '0.68rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <CheckCircle2 size={12} /> {d}
                </span>
              ))}
            </div>
          </div>

          <ProcessDiagram type={activeStage.diagramType} color={activeStage.color} />
        </div>

        {/* Vertical Complete Process Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
          {DESIGN_PROCESS.map((stage, idx) => (
            <div
              key={stage.step}
              onClick={() => setActiveIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setActiveIndex(idx)}
              className="glass-panel process-card interactive-card"
              style={{
                borderRadius: 18,
                padding: '1.35rem 1.6rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                cursor: 'pointer',
                borderColor: activeIndex === idx ? stage.color : 'rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', maxWidth: 720 }}>
                <span
                  className="font-display"
                  style={{ fontSize: '1.5rem', fontWeight: 800, color: stage.color, minWidth: 44 }}
                >
                  {stage.step}
                </span>
                <div>
                  <h3 className="font-display" style={{ fontSize: '1.1rem' }}>
                    {stage.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    {stage.tagline}
                  </p>
                </div>
              </div>
              <span
                className="font-mono"
                style={{ fontSize: '0.7rem', color: stage.color, letterSpacing: '0.12em' }}
              >
                INSPECT PHASE →
              </span>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="btn-cyber btn-cyber-primary"
          >
            <span>Experience the Result in Explore Hub</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
