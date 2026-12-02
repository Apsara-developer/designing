import React from 'react';

// Procedural SVG futuristic architectural & holographic schematics
// Guarantees crisp high-DPI visuals with zero broken image dependencies.
export default function VisualBlueprint({ type = 'spire', color = '#00f0ff', title = '' }) {
  const accent = color || '#00f0ff';

  const renderArtwork = () => {
    switch (type) {
      case 'spire':
      case 'terraces':
        return (
          <g>
            <line x1="20" y1="150" x2="260" y2="150" stroke={accent} strokeOpacity="0.4" />
            <polygon
              points="140,16 168,150 112,150"
              fill={`${accent}14`}
              stroke={accent}
              strokeWidth="1.6"
            />
            <polygon
              points="140,34 156,150 124,150"
              fill="none"
              stroke="#9d4edd"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <rect x="82" y="96" width="26" height="54" fill={`${accent}16`} stroke={accent} />
            <rect x="172" y="84" width="26" height="66" fill={`${accent}16`} stroke={accent} />
            <line x1="108" y1="108" x2="172" y2="108" stroke="#ff2e93" strokeWidth="1.5" />
            <circle cx="140" cy="16" r="4" fill={accent} />
          </g>
        );
      case 'solar':
      case 'turbine':
        return (
          <g>
            <circle
              cx="140"
              cy="82"
              r="46"
              fill={`${accent}10`}
              stroke={accent}
              strokeDasharray="5 4"
            />
            <circle cx="140" cy="82" r="24" fill="none" stroke="#00ffa3" strokeWidth="1.6" />
            <line x1="140" y1="36" x2="140" y2="150" stroke={accent} strokeWidth="2" />
            <path d="M140 82 L176 58 M140 82 L106 58 M140 82 L140 122" stroke="#00ffa3" strokeWidth="2" />
            <rect x="52" y="132" width="176" height="12" rx="3" fill={`${accent}22`} stroke={accent} />
          </g>
        );
      case 'transit':
      case 'maglev':
        return (
          <g>
            <path
              d="M24 118 Q140 42 256 118"
              fill="none"
              stroke={accent}
              strokeWidth="2.2"
            />
            <path
              d="M24 130 Q140 58 256 130"
              fill="none"
              stroke="#9d4edd"
              strokeWidth="1.4"
              strokeDasharray="6 4"
            />
            <rect x="108" y="74" width="64" height="16" rx="8" fill={accent} fillOpacity="0.3" stroke={accent} />
            <circle cx="72" cy="100" r="5" fill="#ff2e93" />
            <circle cx="208" cy="100" r="5" fill="#00ffa3" />
          </g>
        );
      case 'quantum':
      case 'robotics':
      case 'neural-device':
      case 'matter-cube':
      case 'grav-core':
        return (
          <g>
            <polygon
              points="140,24 196,56 196,118 140,150 84,118 84,56"
              fill={`${accent}14`}
              stroke={accent}
              strokeWidth="1.6"
            />
            <polygon
              points="140,42 178,64 178,108 140,130 102,108 102,64"
              fill="none"
              stroke="#ff2e93"
              strokeWidth="1.2"
            />
            <circle cx="140" cy="86" r="14" fill={`${accent}44`} stroke="#fff" strokeWidth="1.2" />
            <line x1="84" y1="56" x2="196" y2="118" stroke={accent} strokeOpacity="0.4" />
            <line x1="196" y1="56" x2="84" y2="118" stroke={accent} strokeOpacity="0.4" />
          </g>
        );
      case 'solar-system':
      case 'space-station':
      case 'spacecraft':
        return (
          <g>
            <ellipse cx="140" cy="84" rx="92" ry="30" fill="none" stroke={accent} strokeOpacity="0.45" />
            <ellipse
              cx="140"
              cy="84"
              rx="64"
              ry="20"
              fill="none"
              stroke="#9d4edd"
              strokeDasharray="4 3"
            />
            <circle cx="140" cy="84" r="16" fill={accent} fillOpacity="0.35" stroke={accent} />
            <circle cx="204" cy="78" r="7" fill="#ff2e93" />
            <circle cx="84" cy="96" r="5" fill="#00ffa3" />
          </g>
        );
      case 'dino-trex':
      case 'dino-plate':
      case 'ancient-dna':
        return (
          <g>
            <path
              d="M65 128 C78 96, 108 74, 146 68 L184 44 L212 50 L206 66 L176 70 L164 108 L182 142 M130 104 L118 142 M146 68 L120 46 L98 54"
              fill="none"
              stroke={accent}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="194" cy="52" r="2.5" fill="#ff2e93" />
            <path d="M40 144 H240" stroke={accent} strokeOpacity="0.35" strokeDasharray="4 4" />
          </g>
        );
      default:
        return (
          <g>
            <circle cx="140" cy="84" r="46" fill={`${accent}12`} stroke={accent} strokeWidth="1.5" />
            <path
              d="M96 60 Q140 108 184 60 M96 108 Q140 60 184 108"
              fill="none"
              stroke="#ff2e93"
              strokeWidth="1.6"
            />
            <circle cx="140" cy="84" r="8" fill={accent} />
          </g>
        );
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        borderRadius: 14,
        overflow: 'hidden',
        border: `1px solid ${accent}40`,
        background: `radial-gradient(circle at 50% 45%, ${accent}18 0%, rgba(4, 7, 17, 0.95) 75%)`,
        padding: '0.65rem',
      }}
    >
      <svg viewBox="0 0 280 168" width="100%" style={{ display: 'block' }}>
        <defs>
          <pattern id={`grid-${type}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke={accent}
              strokeOpacity="0.1"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="280" height="168" fill={`url(#grid-${type})`} />
        {renderArtwork()}
        <text
          x="12"
          y="20"
          fill={accent}
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.6"
        >
          SCHEMATIC // {title ? title.toUpperCase().slice(0, 22) : type.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}
