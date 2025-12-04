import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Sponsors from './pages/Sponsors';
import Guests from './pages/Guests';
import Loader from './components/Loader';
import CRTOverlay from './components/CRTOverlay';
import useKonamiCode from './hooks/useKonamiCode';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  const isCheatMode = useKonamiCode();

  return (
    <div className={isCheatMode ? 'invert hue-rotate-180 transition-all duration-1000' : 'transition-all duration-1000'}>
      {loading && <Loader onLoadingComplete={() => setLoading(false)} />}
      {!loading && (
        <>
          <CRTOverlay />
          <Router>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="events" element={<Events />} />
                <Route path="guests" element={<Guests />} />
                <Route path="sponsors" element={<Sponsors />} />
                <Route path="gallery" element={<Gallery />} />
                <Route path="contact" element={<Contact />} />
              </Route>
            </Routes>
          </Router>
        </>
      )}
    </div>
  );
}

export default App;
