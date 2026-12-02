import React, { useEffect, useState } from 'react';
import {
  Activity,
  Building2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  RotateCcw,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import SmartCityScene from '../components/three/SmartCityScene';
import VisualBlueprint from '../components/common/VisualBlueprint';
import { CITY_BUILDINGS, CITY_ZONES } from '../data/cityData';
import { novaAudio } from '../utils/audioSynth';

export default function SmartCityPage({ initialZone = 'all', initialBuildingId = null, quality }) {
  const [activeZone, setActiveZone] = useState(initialZone || 'all');
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [resetTrigger, setResetTrigger] = useState(0);

  useEffect(() => {
    if (initialZone) setActiveZone(initialZone);
    if (initialBuildingId) {
      const b = CITY_BUILDINGS.find((item) => item.id === initialBuildingId);
      if (b) setSelectedBuilding(b);
    }
  }, [initialZone, initialBuildingId]);

  const handleSelectZone = (zoneId) => {
    novaAudio.playChime(520, 0.1);
    setActiveZone(zoneId);
    setSelectedBuilding(null);
  };

  const handleSelectBuilding = (building) => {
    if (building) novaAudio.playChime(680, 0.14);
    setSelectedBuilding(building);
    if (building && activeZone !== 'all' && building.zoneId !== activeZone) {
      setActiveZone(building.zoneId);
    }
  };

  const visibleBuildings =
    activeZone === 'all'
      ? CITY_BUILDINGS
      : CITY_BUILDINGS.filter((b) => b.zoneId === activeZone);

  const stepBuilding = (dir) => {
    const list = visibleBuildings.length > 0 ? visibleBuildings : CITY_BUILDINGS;
    const idx = selectedBuilding ? list.findIndex((b) => b.id === selectedBuilding.id) : -1;
    const nextIdx = (idx + dir + list.length) % list.length;
    handleSelectBuilding(list[nextIdx]);
  };

  const currentZoneInfo = CITY_ZONES.find(
    (z) => z.id === (selectedBuilding?.zoneId || activeZone)
  );

  return (
    <div className="viewport-3d-shell" style={{ height: '100vh' }}>
      {/* Interactive 3D City Canvas */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <SmartCityScene
          activeZone={activeZone}
          selectedBuilding={selectedBuilding}
          onSelectBuilding={handleSelectBuilding}
          resetTrigger={resetTrigger}
          quality={quality}
        />
      </div>

      {/* Top Left Zone Overview HUD */}
      <div
        className="glass-panel"
        style={{
          position: 'absolute',
          top: 96,
          left: 18,
          zIndex: 20,
          borderRadius: 18,
          padding: '1rem 1.2rem',
          maxWidth: 340,
          pointerEvents: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '0.45rem',
          }}
        >
          <span className="hud-badge" style={{ padding: '0.26rem 0.65rem', fontSize: '0.64rem' }}>
            <Building2 size={12} />
            SMART CITY 2050
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedBuilding(null);
              setActiveZone('all');
              setResetTrigger((v) => v + 1);
            }}
            title="Reset Camera"
            style={{
              background: 'rgba(0, 240, 255, 0.1)',
              border: '1px solid rgba(0, 240, 255, 0.3)',
              color: '#00f0ff',
              borderRadius: 999,
              padding: '0.26rem 0.55rem',
              fontSize: '0.64rem',
              fontFamily: 'JetBrains Mono, monospace',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
            }}
          >
            <RotateCcw size={11} /> RESET
          </button>
        </div>

        <h1 className="font-display" style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>
          {currentZoneInfo ? currentZoneInfo.name : 'Metropolis Overview'}
        </h1>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
          {currentZoneInfo
            ? currentZoneInfo.description
            : 'Orbit freely, filter by futuristic district, or click any glowing building beacon to inspect its architecture.'}
        </p>
      </div>

      {/* Bottom Zone Selector Bar */}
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
          width: 'min(96vw, 860px)',
        }}
      >
        <button
          type="button"
          onClick={() => handleSelectZone('all')}
          className={`nova-nav-item ${activeZone === 'all' ? 'active' : ''}`}
          style={{ fontSize: '0.68rem', padding: '0.42rem 0.78rem' }}
        >
          <Layers size={12} /> All Zones
        </button>
        {CITY_ZONES.map((zone) => {
          const isActive = activeZone === zone.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => handleSelectZone(zone.id)}
              style={{
                padding: '0.42rem 0.78rem',
                borderRadius: 999,
                border: `1px solid ${isActive ? zone.color : 'rgba(255,255,255,0.12)'}`,
                background: isActive ? zone.color : 'rgba(8, 15, 34, 0.75)',
                color: isActive ? '#040711' : '#cbd5f5',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.68rem',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {zone.shortName}
            </button>
          );
        })}
      </div>

      {/* Animated Building Information Panel */}
      {selectedBuilding && (
        <aside
          className="glass-panel-strong"
          style={{
            position: 'absolute',
            top: 96,
            right: 18,
            bottom: 88,
            width: 'min(390px, calc(100vw - 36px))',
            zIndex: 30,
            borderRadius: 22,
            padding: '1.35rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            borderColor: `${selectedBuilding.color}66`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span
                className="font-mono"
                style={{
                  fontSize: '0.68rem',
                  color: selectedBuilding.color,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                {CITY_ZONES.find((z) => z.id === selectedBuilding.zoneId)?.name}
              </span>
              <h2 className="font-display" style={{ fontSize: '1.25rem', marginTop: '0.2rem' }}>
                {selectedBuilding.name}
              </h2>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {selectedBuilding.subtitle}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedBuilding(null)}
              aria-label="Close building panel"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.16)',
                color: '#fff',
                borderRadius: '50%',
                width: 32,
                height: 32,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Futuristic Architectural Blueprint Visual */}
          <VisualBlueprint
            type={selectedBuilding.blueprintType}
            color={selectedBuilding.color}
            title={selectedBuilding.name}
          />

          {/* Telemetry Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
            <div
              style={{
                padding: '0.65rem 0.75rem',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.62rem', color: '#8aa0c8' }}>
                <Activity size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                SCALE / SPAN
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: 3 }}>
                {selectedBuilding.height}
              </div>
            </div>
            <div
              style={{
                padding: '0.65rem 0.75rem',
                borderRadius: 12,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div className="font-mono" style={{ fontSize: '0.62rem', color: '#8aa0c8' }}>
                <Zap size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                ENERGY SYSTEM
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: 3, color: '#00ffa3' }}>
                {selectedBuilding.energyRating}
              </div>
            </div>
          </div>

          <p style={{ fontSize: '0.88rem', color: '#cbd5f5', lineHeight: 1.6 }}>
            {selectedBuilding.description}
          </p>

          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.68rem',
                color: selectedBuilding.color,
                letterSpacing: '0.12em',
                marginBottom: '0.5rem',
              }}
            >
              <Cpu size={12} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              KEY INNOVATIONS
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {selectedBuilding.highlights.map((item) => (
                <li
                  key={item}
                  style={{
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                  }}
                >
                  <Sparkles size={13} color={selectedBuilding.color} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step Between Buildings */}
          <div
            style={{
              marginTop: 'auto',
              paddingTop: '0.75rem',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              gap: '0.6rem',
            }}
          >
            <button
              type="button"
              onClick={() => stepBuilding(-1)}
              className="btn-cyber btn-cyber-ghost"
              style={{ flex: 1, padding: '0.55rem 0.8rem', fontSize: '0.68rem' }}
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <button
              type="button"
              onClick={() => stepBuilding(1)}
              className="btn-cyber btn-cyber-primary"
              style={{ flex: 1, padding: '0.55rem 0.8rem', fontSize: '0.68rem' }}
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}
