import { useState, useEffect } from 'react';
import Header        from '../components/layout/Header.jsx';
import Footer        from '../components/layout/Footer.jsx';
import Hero          from '../components/home/Hero.jsx';
import AboutSection  from '../components/home/AboutSection.jsx';
import ServicesSection from '../components/home/ServicesSection.jsx';
import WorksSection  from '../components/home/WorksSection.jsx';
import Testimonials  from '../components/home/Testimonials.jsx';
import Clients       from '../components/home/Clients.jsx';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  if (loading) {
  return (
    <div className="fixed inset-0 bg-beeblack flex items-center justify-center z-[9999]">
      <img
        src="/assets/loader-7Pkz3rjX.gif"
        alt="Loading…"
        className="w-52 h-52"
      />
    </div>
  );
}

  return (
    <div className="bg-beebg">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
        <WorksSection />
        <Testimonials />
        <Clients />
      </main>
      <Footer />
    </div>
  );
}
