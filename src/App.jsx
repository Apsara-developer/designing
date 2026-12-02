import React, { useCallback, useState } from 'react';
import LoadingScreen from './components/common/LoadingScreen';
import Navbar from './components/common/Navbar';
import CustomCursor from './components/common/CustomCursor';
import TransitionOverlay from './components/common/TransitionOverlay';
import HomePage from './pages/HomePage';
import SmartCityPage from './pages/SmartCityPage';
import FutureMuseumPage from './pages/FutureMuseumPage';
import ExplorePage from './pages/ExplorePage';
import AboutPage from './pages/AboutPage';
import ProcessPage from './pages/ProcessPage';

const PAGE_LABELS = {
  home: 'HOMEPAGE SKYLINE',
  city: 'SMART CITY 2050',
  museum: 'FUTURE MUSEUM',
  explore: 'SPATIAL EXPLORE HUB',
  about: 'NOVACRAFT STUDIO',
  process: 'CREATIVE PROCESS',
};

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [navParams, setNavParams] = useState({});
  const [transitioning, setTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState('');
  const [quality, setQuality] = useState('high');

  const handleNavigate = useCallback((targetPage, params = {}) => {
    setTransitionLabel(`ENTERING ${PAGE_LABELS[targetPage] || targetPage.toUpperCase()}`);
    setTransitioning(true);
    setTimeout(() => {
      setActivePage(targetPage);
      setNavParams(params);
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        setTransitioning(false);
      }, 240);
    }, 260);
  }, []);

  const toggleQuality = () => {
    setQuality((q) => (q === 'high' ? 'eco' : 'high'));
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <CustomCursor />
      <TransitionOverlay active={transitioning} label={transitionLabel} />

      <Navbar
        activePage={activePage}
        onNavigate={(page) => handleNavigate(page)}
        quality={quality}
        onToggleQuality={toggleQuality}
      />

      <main>
        {activePage === 'home' && <HomePage onNavigate={handleNavigate} quality={quality} />}
        {activePage === 'city' && (
          <SmartCityPage
            initialZone={navParams.zoneId || 'all'}
            initialBuildingId={navParams.buildingId || null}
            quality={quality}
          />
        )}
        {activePage === 'museum' && (
          <FutureMuseumPage
            initialGalleryId={navParams.galleryId || 'space'}
            initialEnter={Boolean(navParams.enter)}
            quality={quality}
          />
        )}
        {activePage === 'explore' && <ExplorePage onNavigate={handleNavigate} quality={quality} />}
        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} quality={quality} />}
        {activePage === 'process' && <ProcessPage onNavigate={handleNavigate} />}
      </main>
    </div>
  );
}
