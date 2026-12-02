import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Sparkles,
  X,
} from 'lucide-react';
import FutureMuseumScene from '../components/three/FutureMuseumScene';
import VisualBlueprint from '../components/common/VisualBlueprint';
import { MUSEUM_GALLERIES } from '../data/museumData';
import { novaAudio } from '../utils/audioSynth';

export default function FutureMuseumPage({
  initialGalleryId = 'space',
  initialEnter = false,
  quality,
}) {
  const [entered, setEntered] = useState(Boolean(initialEnter));
  const [activeGalleryId, setActiveGalleryId] = useState(initialGalleryId || 'space');
  const [selectedExhibit, setSelectedExhibit] = useState(null);

  useEffect(() => {
    if (initialGalleryId) setActiveGalleryId(initialGalleryId);
    if (initialEnter) setEntered(true);
  }, [initialGalleryId, initialEnter]);

  const activeGallery =
    MUSEUM_GALLERIES.find((g) => g.id === activeGalleryId) || MUSEUM_GALLERIES[0];

  const handleEnterMuseum = () => {
    novaAudio.playTransition();
    setEntered(true);
  };

  const handleSelectGallery = (id) => {
    novaAudio.playChime(587, 0.12);
    setActiveGalleryId(id);
    setSelectedExhibit(null);
  };

  const handleSelectExhibit = (exhibit) => {
    if (exhibit) novaAudio.playChime(740, 0.14);
    setSelectedExhibit(exhibit);
  };

  const stepExhibit = (dir) => {
    const list = activeGallery.exhibits;
    const idx = selectedExhibit ? list.findIndex((e) => e.id === selectedExhibit.id) : -1;
    const next = list[(idx + dir + list.length) % list.length];
    handleSelectExhibit(next);
  };

  return (
    <div className="viewport-3d-shell" style={{ height: '100vh' }}>
      {/* 3D Virtual Museum Canvas */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <FutureMuseumScene
          entered={entered}
          onEnter={handleEnterMuseum}
          activeGallery={activeGallery}
          selectedExhibit={selectedExhibit}
          onSelectExhibit={handleSelectExhibit}
          quality={quality}
        />
      </div>

      {/* Entrance Welcome Overlay */}
      {!entered && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            top: 96,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
            borderRadius: 20,
            padding: '1.25rem 1.8rem',
            width: 'min(92vw, 660px)',
            textAlign: 'center',
          }}
        >
          <div className="hud-badge" style={{ marginBottom: '0.6rem' }}>
            <Globe2 size={13} />
            NOVACRAFT VIRTUAL MUSEUM · ENTRANCE ATRIUM
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.85rem)', marginBottom: '0.45rem' }}>
            Welcome to the <span className="gradient-text-cyan">Future Museum</span>
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Five interactive 3D wings archiving spaceflight, embodied robotics, prehistoric worlds,
            speculative inventions, and human evolution. Click the portal below to begin.
          </p>
        </div>
      )}

      {/* Inside Gallery Header HUD */}
      {entered && (
        <>
          <div
            className="glass-panel"
            style={{
              position: 'absolute',
              top: 96,
              left: 18,
              zIndex: 20,
              borderRadius: 18,
              padding: '1rem 1.2rem',
              maxWidth: 360,
              borderColor: `${activeGallery.color}55`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.45rem',
                gap: '0.75rem',
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: '0.68rem',
                  color: activeGallery.color,
                  letterSpacing: '0.14em',
                }}
              >
                {activeGallery.code} // CURATED GALLERY
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedExhibit(null);
                  setEntered(false);
                }}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#cbd5f5',
                  borderRadius: 999,
                  padding: '0.24rem 0.6rem',
                  fontSize: '0.64rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.28rem',
                }}
              >
                <ArrowLeft size={11} /> ENTRANCE
              </button>
            </div>
            <h1 className="font-display" style={{ fontSize: '1.15rem', marginBottom: '0.28rem' }}>
              {activeGallery.name}
            </h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              {activeGallery.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.8rem' }}>
              {activeGallery.exhibits.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleSelectExhibit(ex)}
                  style={{
                    padding: '0.28rem 0.62rem',
                    borderRadius: 999,
                    border: `1px solid ${ex.color}66`,
                    background:
                      selectedExhibit?.id === ex.id ? ex.color : 'rgba(255,255,255,0.05)',
                    color: selectedExhibit?.id === ex.id ? '#040711' : '#e2e8f0',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.64rem',
                    cursor: 'pointer',
                  }}
                >
                  {ex.name}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom 5-Wing Gallery Switcher */}
          <div
            className="glass-panel"
            style={{
              position: 'absolute',
              bottom: 18,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 20,
              borderRadius: 18,
              padding: '0.55rem 0.7rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.45rem',
              width: 'min(96vw, 820px)',
            }}
          >
            {MUSEUM_GALLERIES.map((g) => {
              const isActive = g.id === activeGallery.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => handleSelectGallery(g.id)}
                  style={{
                    padding: '0.44rem 0.85rem',
                    borderRadius: 999,
                    border: `1px solid ${isActive ? g.color : 'rgba(255,255,255,0.14)'}`,
                    background: isActive ? g.color : 'rgba(8, 15, 34, 0.75)',
                    color: isActive ? '#040711' : '#cbd5f5',
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.68rem',
                    fontWeight: isActive ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {g.name}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Animated Exhibit Detail Modal */}
      {selectedExhibit && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            background: 'rgba(3, 6, 16, 0.58)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.2rem',
          }}
          onClick={() => setSelectedExhibit(null)}
        >
          <div
            className="glass-panel-strong"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(620px, 100%)',
              maxHeight: '86vh',
              overflowY: 'auto',
              borderRadius: 24,
              padding: '1.65rem',
              borderColor: `${selectedExhibit.color}66`,
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.68rem',
                    color: selectedExhibit.color,
                    letterSpacing: '0.14em',
                    marginBottom: '0.25rem',
                  }}
                >
                  {selectedExhibit.era} · {selectedExhibit.category}
                </div>
                <h2 className="font-display" style={{ fontSize: '1.4rem' }}>
                  {selectedExhibit.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedExhibit(null)}
                aria-label="Close Exhibit Modal"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  color: '#fff',
                  borderRadius: '50%',
                  width: 34,
                  height: 34,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={16} />
              </button>
            </div>

            <VisualBlueprint
              type={selectedExhibit.exhibitType}
              color={selectedExhibit.color}
              title={selectedExhibit.name}
            />

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {selectedExhibit.specs.map((spec) => (
                <span
                  key={spec}
                  className="font-mono"
                  style={{
                    padding: '0.32rem 0.68rem',
                    borderRadius: 999,
                    background: `${selectedExhibit.color}16`,
                    border: `1px solid ${selectedExhibit.color}44`,
                    color: selectedExhibit.color,
                    fontSize: '0.68rem',
                  }}
                >
                  <Sparkles size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  {spec}
                </span>
              ))}
            </div>

            <p style={{ fontSize: '0.96rem', color: '#ffffff', lineHeight: 1.55 }}>
              {selectedExhibit.summary}
            </p>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {selectedExhibit.details}
            </p>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '0.75rem',
                paddingTop: '0.75rem',
                borderTop: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <button
                type="button"
                onClick={() => stepExhibit(-1)}
                className="btn-cyber btn-cyber-ghost"
                style={{ padding: '0.6rem 1rem', fontSize: '0.7rem' }}
              >
                <ChevronLeft size={14} /> Previous Exhibit
              </button>
              <button
                type="button"
                onClick={() => stepExhibit(1)}
                className="btn-cyber btn-cyber-primary"
                style={{ padding: '0.6rem 1rem', fontSize: '0.7rem' }}
              >
                Next Exhibit <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
