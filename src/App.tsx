import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
import ScrollUI from './components/ScrollUI';
import RequestSampleModal from './components/RequestSampleModal';
import { Analytics } from '@vercel/analytics/react';

import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Export from './pages/Export';
import Contact from './pages/Contact';
import { sceneState, useScene3D } from './three/sceneState';

// three.js is heavy: load it on its own chunk so first paint isn't blocked.
const Backdrop = lazy(() => import('./three/Backdrop'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const scene = useScene3D();
  const { pathname } = useLocation();

  useEffect(() => {
    sceneState.page = pathname === '/' ? 'home' : 'inner';
    if (pathname !== '/') {
      sceneState.journeyTarget = 0;
      sceneState.progressTarget = 0;
    }
  }, [pathname]);

  return (
    <div className="relative z-10 min-h-screen flex flex-col font-sans">
      {scene && (
        <Suspense fallback={null}>
          <Backdrop />
        </Suspense>
      )}
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/export" element={<Export />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <ScrollUI />
      <WhatsAppFAB />
      <RequestSampleModal />
      <Analytics />
    </div>
  );
}

export default App;
