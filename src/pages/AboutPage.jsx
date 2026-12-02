import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import AboutMonolithScene from '../components/three/AboutMonolithScene';
import { ABOUT_PILLARS, VISION_TIMELINE } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage({ onNavigate, quality }) {
  const containerRef = useRef(null);
  const [activeYear, setActiveYear] = useState(VISION_TIMELINE[0].year);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const currentMilestone =
    VISION_TIMELINE.find((m) => m.year === activeYear) || VISION_TIMELINE[0];

  return (
    <div ref={containerRef} className="page-section cyber-grid-bg" style={{ minHeight: '100vh' }}>
      <div className="container-max">
        {/* Hero Split */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
            marginBottom: '4.5rem',
          }}
        >
          <div className="about-reveal">
            <div className="hud-badge" style={{ marginBottom: '1rem' }}>
              <Layers size={13} />
              ABOUT NOVACRAFT STUDIO
            </div>
            <h1
              className="font-editorial"
              style={{
                fontSize: 'clamp(2rem, 4.2vw, 3.3rem)',
                lineHeight: 1.12,
                marginBottom: '1.25rem',
              }}
            >
              “We Don&apos;t Just Design Spaces.{' '}
              <span className="gradient-text-cyan">We Design Possibilities.”</span>
            </h1>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '1.05rem',
                lineHeight: 1.72,
                marginBottom: '1.8rem',
              }}
            >
              NovaCraft is an international creative design studio operating at the intersection of
              speculative architecture, real-time 3D web engineering, and cultural storytelling. We
              craft digital worlds that evoke the awe of walking into a living city of 2050.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
              <button
                type="button"
                onClick={() => onNavigate('process')}
                className="btn-cyber btn-cyber-primary"
              >
                <span>Explore Our Process</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('city')}
                className="btn-cyber btn-cyber-ghost"
              >
                <span>Tour Smart City 2050</span>
              </button>
            </div>
          </div>

          <div
            className="glass-panel about-reveal"
            style={{
              height: 410,
              borderRadius: 26,
              overflow: 'hidden',
              position: 'relative',
              borderColor: 'rgba(0, 240, 255, 0.28)',
            }}
          >
            <AboutMonolithScene quality={quality} />
            <div
              className="font-mono"
              style={{
                position: 'absolute',
                bottom: 14,
                left: 18,
                fontSize: '0.68rem',
                color: '#00f0ff',
                letterSpacing: '0.14em',
              }}
            >
              INTERACTIVE MONOLITH // DRAG TO INSPECT
            </div>
          </div>
        </div>

        {/* 5 Core Vision Pillars */}
        <div className="about-reveal" style={{ marginBottom: '4.5rem' }}>
          <h2 className="font-display" style={{ fontSize: '1.45rem', marginBottom: '1.5rem' }}>
            Five Pillars of <span className="gradient-text-magenta">NovaCraft Craft</span>
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.15rem',
            }}
          >
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="glass-panel"
                style={{
                  borderRadius: 20,
                  padding: '1.45rem',
                  borderColor: `${pillar.color}33`,
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.68rem',
                    color: pillar.color,
                    letterSpacing: '0.12em',
                    marginBottom: '0.55rem',
                  }}
                >
                  {pillar.metric}
                </div>
                <h3 className="font-display" style={{ fontSize: '1.05rem', marginBottom: '0.55rem' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Animated Vision Timeline */}
        <div className="glass-panel-strong about-reveal" style={{ borderRadius: 26, padding: '2.2rem' }}>
          <div style={{ marginBottom: '1.8rem' }}>
            <div className="hud-badge" style={{ marginBottom: '0.7rem' }}>
              <Sparkles size={13} />
              VISION TIMELINE · 2024 – 2050
            </div>
            <h2 className="font-editorial" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)' }}>
              The Evolution of Spatial Design
            </h2>
          </div>

          {/* Horizontal Year Selector Track */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '2rem',
              position: 'relative',
            }}
          >
            {VISION_TIMELINE.map((item) => {
              const active = item.year === activeYear;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => setActiveYear(item.year)}
                  style={{
                    flex: '1 1 130px',
                    padding: '0.9rem 1rem',
                    borderRadius: 16,
                    border: `1px solid ${active ? item.color : 'rgba(255,255,255,0.1)'}`,
                    background: active ? `${item.color}1c` : 'rgba(255,255,255,0.03)',
                    color: '#fff',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <div
                    className="font-display"
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: active ? item.color : '#8aa0c8',
                    }}
                  >
                    {item.year}
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: '0.2rem' }}>
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Card */}
          <div
            style={{
              padding: '1.6rem',
              borderRadius: 18,
              background: `linear-gradient(135deg, ${currentMilestone.color}14 0%, rgba(4,7,17,0.8) 100%)`,
              border: `1px solid ${currentMilestone.color}44`,
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                color: currentMilestone.color,
                letterSpacing: '0.14em',
                marginBottom: '0.4rem',
              }}
            >
              ERA {currentMilestone.year} // {currentMilestone.subtitle.toUpperCase()}
            </div>
            <h3 className="font-display" style={{ fontSize: '1.45rem', marginBottom: '0.6rem' }}>
              {currentMilestone.title}
            </h3>
            <p style={{ color: '#cbd5f5', fontSize: '0.96rem', maxWidth: 780, lineHeight: 1.7 }}>
              {currentMilestone.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
