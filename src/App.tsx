import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Temoignages from './pages/Temoignages';
import NouveauTemoignage from './pages/NouveauTemoignage';
import TemoignageDetail from './pages/TemoignageDetail';
import Urgence from './pages/Urgence';
import Don from './pages/Don';
import Admin from './pages/Admin';
import SplashScreen from './components/SplashScreen';

function App() {
  // ✅ Splash uniquement au 1er chargement de la session/app
  const [showSplash, setShowSplash] = useState(() => {
    return !sessionStorage.getItem('splashShown');
  });

  useEffect(() => {
    if (showSplash) {
      sessionStorage.setItem('splashShown', '1');
      const t = setTimeout(() => setShowSplash(false), 3200);
      return () => clearTimeout(t);
    }
  }, [showSplash]);

  return (
    <>
      {showSplash && <SplashScreen />}

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/temoignages" element={<Temoignages />} />
          <Route path="/temoignages/nouveau" element={<NouveauTemoignage />} />
          <Route path="/temoignages/:id" element={<TemoignageDetail />} />
          <Route path="/urgence" element={<Urgence />} />
          <Route path="/don" element={<Don />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;