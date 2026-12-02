import React from 'react';

export default class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'radial-gradient(circle at 50% 35%, rgba(0, 240, 255, 0.16) 0%, #040711 72%)',
            padding: '2rem',
            textAlign: 'center',
          }}
        >
          <div className="hud-badge" style={{ marginBottom: '1rem' }}>
            <span className="hud-dot" />
            2.5D HOLOGRAPHIC FALLBACK ACTIVE
          </div>
          <p style={{ color: '#a5b4d4', maxWidth: 460, fontSize: '0.92rem' }}>
            WebGL hardware acceleration is unavailable on this browser context. Interactive
            navigation, schematics, and exhibits remain fully accessible.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
