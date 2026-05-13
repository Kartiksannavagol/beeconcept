import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home     from './pages/Home.jsx';
import About    from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Contact  from './pages/Contact.jsx';
import Team     from './pages/Team.jsx';

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/about"   element={<About />} />
        <Route path="/service" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/team"    element={<Team />} />
        <Route path="*"        element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
