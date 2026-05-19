import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Team from './pages/Team.jsx';

import Sterkros from './pages/projects/Sterkros.jsx';
import Kalpa from './pages/projects/Kalpa.jsx';
import Logo from './pages/projects/logo.jsx';
import Package from './pages/projects/package.jsx';
import ThreeD from './pages/projects/3D.jsx';
import Website from './pages/projects/website.jsx';
import UIUX from './pages/projects/uiux.jsx';
import Magazine from './pages/projects/magazine.jsx';
import TitleDesign from './pages/projects/titledesign.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/service" element={<Services />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/team" element={<Team />} />

        {/* STERKROS PAGE */}
        <Route path="/sterkros" element={<Sterkros />} />
        {/* KALPA PAGE */}
        <Route path="/kalpa" element={<Kalpa />} />
        {/* LOGO PAGE */}
        <Route path="/logo" element={<Logo />} />
        {/* PACKAGE PAGE */}
        <Route path="/package" element={<Package />} />
        {/* THREE D PAGE */}
        <Route path="/3d" element={<ThreeD />} />
        {/* WEBSITE PAGE */}
        <Route path="/website" element={<Website />} />
        {/* UI/UX PAGE */}
        <Route path="/uiux" element={<UIUX />} />
        {/* MAGAZINE PAGE */}
        <Route path="/magazine" element={<Magazine />} />
        {/* TITLE DESIGN PAGE */}
        <Route path="/titledesign" element={<TitleDesign />} />
      </Routes>
    </BrowserRouter>
  );
}