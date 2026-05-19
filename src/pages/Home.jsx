import { useState, useEffect } from 'react';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import Hero from '../components/home/Hero.jsx';
import AboutSection from '../components/home/AboutSection.jsx';
import ServicesSection from '../components/home/ServicesSection.jsx';
import WorksSection from '../components/home/WorksSection.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import Clients from '../components/home/Clients.jsx';

export default function Home() {
  const [loading, setLoading] = useState(true);

  // Loader
  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(t);
  }, []);

  // Scroll to section after page loads
  useEffect(() => {
    if (!loading && window.location.hash) {

      const id = window.location.hash.replace('#', '');

      const scrollToSection = () => {
  const element = document.getElementById(id);

  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  } else {
    setTimeout(scrollToSection, 300);
  }
};

setTimeout(scrollToSection, 700);
    }
  }, [loading]);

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

        {/* Work Section */}
        <WorksSection />

        <Testimonials />
        <Clients />
      </main>

      <Footer />
    </div>
  );
}