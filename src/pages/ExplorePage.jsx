import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  Globe2,
  Sparkles,
} from 'lucide-react';
import ExploreNexusScene from '../components/three/ExploreNexusScene';
import VisualBlueprint from '../components/common/VisualBlueprint';
import { CITY_BUILDINGS, CITY_ZONES } from '../data/cityData';
import { MUSEUM_GALLERIES } from '../data/museumData';

export default function ExplorePage({ onNavigate, quality }) {
  const [filter, setFilter] = useState('all');

  const allNodes = useMemo(() => {
    const city = CITY_ZONES.map((z) => ({
      id: `city-${z.id}`,
      rawId: z.id,
      realm: 'city',
      realmLabel: 'Smart City 2050',
      code: z.code,
      name: z.name,
      shortName: z.shortName,
      color: z.color,
      tagline: z.tagline,
      description: z.description,
      items: CITY_BUILDINGS.filter((b) => b.zoneId === z.id).map((b) => ({
        id: b.id,
        name: b.name,
        blueprintType: b.blueprintType,
      })),
    }));

    const museum = MUSEUM_GALLERIES.map((g) => ({
      id: `museum-${g.id}`,
      rawId: g.id,
      realm: 'museum',
      realmLabel: 'Future Museum',
      code: g.code,
      name: g.name,
      shortName: g.shortName,
      color: g.color,
      tagline: g.subtitle,
      description: g.description,
      items: g.exhibits.map((ex) => ({
        id: ex.id,
        name: ex.name,
        blueprintType: ex.exhibitType,
      })),
    }));

    return [...city, ...museum];
  }, []);

  const [selectedNode, setSelectedNode] = useState(allNodes[0]);

  const filteredNodes = allNodes.filter((n) => (filter === 'all' ? true : n.realm === filter));

  const launchDestination = (node, itemId = null) => {
    if (node.realm === 'city') {
      onNavigate('city', { zoneId: node.rawId, buildingId: itemId });
    } else {
      onNavigate('museum', { galleryId: node.rawId, enter: true });
    }
  };

  return (
    <div className="page-section cyber-grid-bg" style={{ minHeight: '100vh' }}>
      <div className="container-max">
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.25rem',
            marginBottom: '2rem',
          }}
        >
          <div>
            <div className="hud-badge" style={{ marginBottom: '0.85rem' }}>
              <Compass size={13} />
              SPATIAL COMMAND NEXUS
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(1.85rem, 3.8vw, 3rem)' }}>
              Explore <span className="gradient-text-cyan">2050 × Future Museum</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 640, marginTop: '0.45rem' }}>
              Navigate seamlessly between Smart City 2050 districts and Future Museum wings.
              Select any orbital node below or inspect its live preview before launching.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="btn-cyber btn-cyber-ghost"
          >
            <ArrowLeft size={15} />
            <span>Return to Main Experience</span>
          </button>
        </div>

        {/* Interactive 3D Nexus + Selected Sector Spotlight */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2.25rem',
          }}
        >
          <div
            className="glass-panel"
            style={{
              height: 410,
              borderRadius: 24,
              overflow: 'hidden',
              position: 'relative',
              borderColor: 'rgba(0, 240, 255, 0.25)',
            }}
          >
            <ExploreNexusScene
              nodes={allNodes}
              activeFilter={filter}
              selectedNodeId={selectedNode?.id}
              onSelectNode={(n) => setSelectedNode(n)}
              quality={quality}
            />
            <div
              className="font-mono"
              style={{
                position: 'absolute',
                bottom: 12,
                left: 16,
                fontSize: '0.66rem',
                color: '#8aa0c8',
                pointerEvents: 'none',
              }}
            >
              CLICK ANY ORBITAL NODE TO PREVIEW · DRAG TO ROTATE
            </div>
          </div>

          {/* Spotlight Card */}
          {selectedNode && (
            <div
              className="glass-panel-strong"
              style={{
                borderRadius: 24,
                padding: '1.6rem',
                borderColor: `${selectedNode.color}55`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.7rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.7rem',
                      color: selectedNode.color,
                      letterSpacing: '0.14em',
                    }}
                  >
                    {selectedNode.realmLabel.toUpperCase()} · {selectedNode.code}
                  </span>
                  {selectedNode.realm === 'city' ? (
                    <Building2 size={16} color={selectedNode.color} />
                  ) : (
                    <Globe2 size={16} color={selectedNode.color} />
                  )}
                </div>

                <h2 className="font-display" style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>
                  {selectedNode.name}
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  {selectedNode.description}
                </p>

                <VisualBlueprint
                  type={selectedNode.items[0]?.blueprintType || 'spire'}
                  color={selectedNode.color}
                  title={selectedNode.name}
                />
              </div>

              <div>
                <div
                  className="font-mono"
                  style={{ fontSize: '0.66rem', color: '#8aa0c8', marginBottom: '0.5rem' }}
                >
                  FEATURED LANDMARKS &amp; EXHIBITS
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.1rem' }}>
                  {selectedNode.items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => launchDestination(selectedNode, item.id)}
                      style={{
                        padding: '0.34rem 0.72rem',
                        borderRadius: 999,
                        border: `1px solid ${selectedNode.color}55`,
                        background: `${selectedNode.color}14`,
                        color: '#f1f5ff',
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.68rem',
                        cursor: 'pointer',
                      }}
                    >
                      <Sparkles size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                      {item.name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => launchDestination(selectedNode)}
                  className="btn-cyber btn-cyber-primary"
                  style={{ width: '100%' }}
                >
                  <span>Launch {selectedNode.name} in 3D</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Filter Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '1.5rem',
          }}
        >
          {[
            ['all', 'All Sectors (10)'],
            ['city', 'Smart City 2050 (5 Zones)'],
            ['museum', 'Future Museum (5 Galleries)'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`nova-nav-item ${filter === key ? 'active' : ''}`}
              style={{ border: '1px solid rgba(0, 240, 255, 0.22)' }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Interactive Sector Directory Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '1.1rem',
          }}
        >
          {filteredNodes.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            return (
              <div
                key={node.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedNode(node)}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedNode(node)}
                className="glass-panel interactive-card"
                style={{
                  borderRadius: 18,
                  padding: '1.25rem',
                  cursor: 'pointer',
                  borderColor: isSelected ? node.color : 'rgba(255,255,255,0.09)',
                  boxShadow: isSelected ? `0 0 28px ${node.color}28` : undefined,
                  transition: 'all 0.25s ease',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.55rem',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: '0.66rem', color: node.color, letterSpacing: '0.12em' }}
                  >
                    {node.realmLabel} · {node.code}
                  </span>
                </div>
                <h3 className="font-display" style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>
                  {node.name}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
                  {node.tagline}
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    launchDestination(node);
                  }}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: node.color,
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: 0,
                  }}
                >
                  ENTER ENVIRONMENT <ArrowRight size={13} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
