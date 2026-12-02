import React, { useState } from 'react';
import {
  Building2,
  Compass,
  Cpu,
  Globe2,
  Layers,
  Menu,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { novaAudio } from '../../utils/audioSynth';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Sparkles },
  { id: 'city', label: 'Smart City 2050', icon: Building2 },
  { id: 'museum', label: 'Future Museum', icon: Globe2 },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'about', label: 'About', icon: Layers },
  { id: 'process', label: 'Process', icon: Cpu },
];

export default function Navbar({ activePage, onNavigate, quality, onToggleQuality }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const handleNav = (id) => {
    novaAudio.playTransition();
    onNavigate(id);
    setMobileOpen(false);
  };

  const handleToggleSound = () => {
    const enabled = novaAudio.toggle();
    setSoundOn(enabled);
  };

  return (
    <>
      <header className="nova-nav glass-panel">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.7rem',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: '#fff',
            textAlign: 'left',
          }}
        >
          <svg viewBox="0 0 40 40" width="32" height="32">
            <defs>
              <linearGradient id="navLogoGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00f0ff" />
                <stop offset="100%" stopColor="#9d4edd" />
              </linearGradient>
            </defs>
            <polygon
              points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5"
              fill="rgba(0, 240, 255, 0.1)"
              stroke="url(#navLogoGrad)"
              strokeWidth="2"
            />
            <path
              d="M14 26 V14 L26 26 V14"
              fill="none"
              stroke="#00f0ff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div>
            <div
              className="font-display"
              style={{ fontSize: '0.92rem', fontWeight: 700, letterSpacing: '0.2em' }}
            >
              NOVACRAFT
            </div>
            <div
              className="font-mono"
              style={{ fontSize: '0.56rem', letterSpacing: '0.16em', color: '#00f0ff' }}
            >
              2050 × MUSEUM
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="nova-nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`nova-nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={14} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            type="button"
            onClick={onToggleQuality}
            title={`3D Render Quality: ${quality === 'high' ? 'High' : 'Eco'}`}
            className="nova-nav-item"
            style={{
              padding: '0.42rem 0.7rem',
              borderColor: 'rgba(0, 240, 255, 0.22)',
              color: quality === 'high' ? '#00ffa3' : '#a5b4d4',
            }}
          >
            <Zap size={13} />
            <span style={{ fontSize: '0.68rem' }}>{quality === 'high' ? 'HD' : 'ECO'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            title={soundOn ? 'Mute Ambient Synth' : 'Enable Ambient Synth'}
            className="nova-nav-item"
            style={{
              padding: '0.45rem 0.65rem',
              borderColor: soundOn ? 'rgba(0, 240, 255, 0.5)' : 'rgba(255,255,255,0.12)',
              color: soundOn ? '#00f0ff' : '#a5b4d4',
            }}
          >
            {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="nova-nav-item nova-mobile-toggle"
            aria-label="Toggle Menu"
            style={{ padding: '0.48rem 0.65rem', borderColor: 'rgba(0,240,255,0.3)' }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="glass-panel-strong"
          style={{
            position: 'fixed',
            top: 86,
            left: 14,
            right: 14,
            zIndex: 999,
            borderRadius: 20,
            padding: '1.15rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`nova-nav-item ${isActive ? 'active' : ''}`}
                style={{ width: '100%', justifyContent: 'flex-start', padding: '0.8rem 1rem' }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
