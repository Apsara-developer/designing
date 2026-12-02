import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Building2,
  Compass,
  Cpu,
  Globe2,
  Layers,
  Sparkles,
} from 'lucide-react';
import HeroCityScene from '../components/three/HeroCityScene';
import { CITY_ZONES } from '../data/cityData';
import { MUSEUM_GALLERIES } from '../data/museumData';
import { DESIGN_PROCESS } from '../data/studioData';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage({ onNavigate, quality }) {
  const heroRef = useRef(null);
  const sectionsRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll for 3D camera motion inside hero
  useEffect(() => {
    const onScroll = () => {
      const max = window.innerHeight * 1.1;
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      setScrollProgress(ratio);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP entrance & scroll-triggered reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.utils.toArray('.reveal-block').forEach((el) => {
        gsap.from(el, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionsRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionsRef}>
      {/* IMMERSIVE 3D HERO */}
      <section ref={heroRef} className="viewport-3d-shell" style={{ minHeight: '100vh' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
          <HeroCityScene scrollProgress={scrollProgress} quality={quality} />
        </div>

        {/* Vignette + Atmospheric Gradient Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            pointerEvents: 'none',
            background:
              'radial-gradient(circle at 25% 50%, rgba(4, 7, 17, 0.78) 0%, rgba(4, 7, 17, 0.35) 55%, rgba(4, 7, 17, 0.85) 100%)',
          }}
        />

        {/* Hero Typography & Actions */}
        <div
          className="container-max"
          style={{
            position: 'relative',
            zIndex: 3,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '6rem 1.5rem 4rem',
          }}
        >
          <div style={{ maxWidth: 740 }}>
            <div className="hud-badge hero-stagger" style={{ marginBottom: '1.35rem' }}>
              <span className="hud-dot" />
              SMART CITY 2050 × FUTURE MUSEUM
            </div>

            <h1
              className="font-display hero-stagger"
              style={{
                fontSize: 'clamp(2.8rem, 7.2vw, 5.8rem)',
                fontWeight: 900,
                letterSpacing: '0.14em',
                lineHeight: 1.02,
                color: '#ffffff',
                textShadow: '0 0 42px rgba(0, 240, 255, 0.35)',
                marginBottom: '0.65rem',
              }}
            >
              NOVACRAFT
            </h1>

            <h2
              className="font-editorial gradient-text-cyan hero-stagger"
              style={{
                fontSize: 'clamp(1.35rem, 3vw, 2.35rem)',
                fontWeight: 700,
                letterSpacing: '0.02em',
                marginBottom: '1.25rem',
              }}
            >
              Designing Tomorrow, Today.
            </h2>

            <p
              className="hero-stagger"
              style={{
                fontSize: 'clamp(1rem, 1.45vw, 1.2rem)',
                color: '#cbd5f5',
                maxWidth: 610,
                lineHeight: 1.72,
                marginBottom: '2.25rem',
                fontWeight: 300,
              }}
            >
              “Step into a world where imagination becomes architecture and innovation becomes
              reality.”
            </p>

            <div
              className="hero-stagger"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}
            >
              <button
                type="button"
                onClick={() => onNavigate('explore')}
                className="btn-cyber btn-cyber-primary"
              >
                <span>Explore the Future</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="btn-cyber btn-cyber-ghost"
              >
                <span>Discover Our Vision</span>
              </button>
            </div>
          </div>

          {/* Bottom Floating Live Telemetry Strip */}
          <div
            className="hero-stagger"
            style={{
              position: 'absolute',
              bottom: 28,
              left: '1.5rem',
              right: '1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
              {[
                ['05', 'SMART CITY ZONES'],
                ['05', 'MUSEUM GALLERIES'],
                ['3D', 'REAL-TIME WEBGL'],
              ].map(([val, lbl]) => (
                <div key={lbl} style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                  <span className="font-display" style={{ color: '#00f0ff', fontWeight: 700 }}>
                    {val}
                  </span>
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.68rem', color: '#8aa0c8', letterSpacing: '0.12em' }}
                  >
                    {lbl}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="font-mono"
              style={{
                fontSize: '0.7rem',
                color: '#8aa0c8',
                letterSpacing: '0.16em',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <span>MOVE POINTER &amp; SCROLL TO NAVIGATE SKYLINE</span>
              <span style={{ color: '#00f0ff' }}>↓</span>
            </div>
          </div>
        </div>
      </section>

      {/* DUAL FLAGSHIP PORTALS: SMART CITY 2050 × FUTURE MUSEUM */}
      <section className="page-section cyber-grid-bg">
        <div className="container-max">
          <div className="reveal-block" style={{ marginBottom: '3.2rem', maxWidth: 740 }}>
            <div className="hud-badge" style={{ marginBottom: '1rem' }}>
              <Sparkles size={13} />
              DUAL IMMERSIVE UNIVERSES
            </div>
            <h2
              className="font-editorial"
              style={{
                fontSize: 'clamp(1.9rem, 3.6vw, 3rem)',
                lineHeight: 1.15,
                marginBottom: '1rem',
              }}
            >
              Two Visionary Worlds, <span className="gradient-text-cyan">One Spatial Journey.</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem' }}>
              Traverse a living carbon-negative metropolis of 2050, then step across the glowing
              threshold into humanity’s most ambitious virtual museum.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '1.75rem',
            }}
          >
            {/* Smart City 2050 Portal */}
            <div
              className="glass-panel reveal-block interactive-card"
              style={{
                borderRadius: 24,
                padding: '2.2rem',
                position: 'relative',
                overflow: 'hidden',
                borderColor: 'rgba(0, 240, 255, 0.28)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.4rem',
                }}
              >
                <span className="hud-badge">
                  <Building2 size={13} />
                  WORLD 01
                </span>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: '#00ffa3' }}>
                  5 INTERACTIVE ZONES
                </span>
              </div>
              <h3
                className="font-display"
                style={{ fontSize: '1.65rem', marginBottom: '0.85rem', letterSpacing: '0.04em' }}
              >
                Smart City 2050
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.96rem' }}>
                Fly across autonomous VTOL corridors, solar-skinned arcologies, rotating wind arrays,
                and the Synapse Quantum Brain. Click any landmark to inspect live architectural specs.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.8rem' }}>
                {CITY_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => onNavigate('city', { zoneId: z.id })}
                    style={{
                      padding: '0.35rem 0.72rem',
                      borderRadius: 999,
                      border: `1px solid ${z.color}55`,
                      background: `${z.color}12`,
                      color: z.color,
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.68rem',
                      cursor: 'pointer',
                    }}
                  >
                    {z.shortName}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('city')}
                className="btn-cyber btn-cyber-primary"
              >
                <span>Enter Smart City 2050</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Future Museum Portal */}
            <div
              className="glass-panel reveal-block interactive-card"
              style={{
                borderRadius: 24,
                padding: '2.2rem',
                position: 'relative',
                overflow: 'hidden',
                borderColor: 'rgba(255, 46, 147, 0.28)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.4rem',
                }}
              >
                <span
                  className="hud-badge"
                  style={{
                    borderColor: 'rgba(255, 46, 147, 0.35)',
                    background: 'rgba(255, 46, 147, 0.08)',
                    color: '#ff2e93',
                  }}
                >
                  <Globe2 size={13} />
                  WORLD 02
                </span>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: '#9d4edd' }}>
                  5 CURATED 3D WINGS
                </span>
              </div>
              <h3
                className="font-display"
                style={{ fontSize: '1.65rem', marginBottom: '0.85rem', letterSpacing: '0.04em' }}
              >
                Future Museum
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.96rem' }}>
                Cross the monumental glowing entrance into five themed 3D wings spanning orbital
                spacecraft, embodied robotics, holographic dinosaurs, inventions, and human evolution.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.8rem' }}>
                {MUSEUM_GALLERIES.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onNavigate('museum', { galleryId: g.id, enter: true })}
                    style={{
                      padding: '0.35rem 0.72rem',
                      borderRadius: 999,
                      border: `1px solid ${g.color}55`,
                      background: `${g.color}12`,
                      color: g.color,
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.68rem',
                      cursor: 'pointer',
                    }}
                  >
                    {g.shortName}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('museum')}
                className="btn-cyber btn-cyber-ghost"
                style={{ borderColor: 'rgba(255, 46, 147, 0.5)' }}
              >
                <span>Step Into Future Museum</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO MANIFESTO + WORKFLOW PREVIEW */}
      <section
        className="page-section"
        style={{
          background: 'linear-gradient(180deg, rgba(7, 13, 30, 0.2) 0%, rgba(11, 20, 46, 0.6) 100%)',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container-max">
          <div
            className="reveal-block"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
              marginBottom: '4rem',
            }}
          >
            <div>
              <div className="hud-badge" style={{ marginBottom: '1rem' }}>
                <Layers size={13} />
                NOVACRAFT STUDIO
              </div>
              <h2
                className="font-editorial"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.65rem)', lineHeight: 1.15, marginBottom: '1rem' }}
              >
                “We Don&apos;t Just Design Spaces.{' '}
                <span className="gradient-text-magenta">We Design Possibilities.</span>”
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.6rem' }}>
                From speculative 2050 masterplans to browser-native WebGL museums, NovaCraft merges
                architectural rigor with cinematic interaction design.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="btn-cyber btn-cyber-ghost"
                >
                  <span>About NovaCraft</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="btn-cyber btn-cyber-primary"
                >
                  <Compass size={15} />
                  <span>Open Spatial Explore Hub</span>
                </button>
              </div>
            </div>

            {/* Compact 5-Step Process Strip */}
            <div className="glass-panel" style={{ borderRadius: 22, padding: '1.8rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1.2rem',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.75rem', color: '#00f0ff', letterSpacing: '0.14em' }}>
                  CREATIVE METHODOLOGY
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('process')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#ff2e93',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  FULL TIMELINE <ArrowRight size={13} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {DESIGN_PROCESS.map((stage) => (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => onNavigate('process')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.7rem 0.9rem',
                      borderRadius: 12,
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      color: '#fff',
                      transition: 'border-color 0.2s ease',
                    }}
                  >
                    <span
                      className="font-display"
                      style={{ color: stage.color, fontSize: '0.92rem', fontWeight: 700, minWidth: 30 }}
                    >
                      {stage.step}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{stage.title}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        {stage.tagline}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Bar */}
          <footer
            style={{
              borderTop: '1px solid var(--border-subtle)',
              paddingTop: '2rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              color: 'var(--text-muted)',
              fontSize: '0.82rem',
            }}
          >
            <div className="font-mono">
              NOVACRAFT STUDIO © 2050 — SMART CITY × FUTURE MUSEUM
            </div>
            <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
              {[
                ['Smart City', 'city'],
                ['Future Museum', 'museum'],
                ['Explore', 'explore'],
                ['About', 'about'],
                ['Process', 'process'],
              ].map(([label, target]) => (
                <button
                  key={target}
                  type="button"
                  onClick={() => onNavigate(target)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#a5b4d4',
                    cursor: 'pointer',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.75rem',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
