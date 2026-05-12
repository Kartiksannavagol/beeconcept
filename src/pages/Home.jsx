import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import Hero from '../components/home/Hero.jsx';
import AboutSection from '../components/home/AboutSection.jsx';
import ServicesSection from '../components/home/ServicesSection.jsx';
import WorksSection from '../components/home/WorksSection.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import Clients from '../components/home/Clients.jsx';
import '../styles/global.css';
import '../styles/responsive.css';

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <WorksSection />
      <Testimonials />
      <Clients />
      <Footer />
    </>
  );
}
