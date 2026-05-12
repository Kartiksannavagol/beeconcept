import { Link } from 'react-router-dom';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import '../styles/about.css';
import '../styles/global.css';

export default function About() {
  return (
    <>
      <Header />

      <div className="about-page-section">
        <div className="about-page-container">
          <div className="about-page-left">
            <h5>• About Us</h5>
            <h1>
              We blend creativity
              with strategy to deliver standout
              designs that inspire and achieve remarkable results
            </h1>
            <p>
              We are a Branding, Web Design Agency based in Hubli specializing in UI/UX and Web Development.
            </p>
            <p>
              With over 8 years of experience, Bee Concept is an energetic, fresh and vibrant team offering creative talent and industry knowledge.
            </p>
            <p>
              As passionate storytellers, we blend design and strategy to accelerate brands across diverse industries. With a fresh perspective and a deep love for our craft, we turn ideas into impactful narratives that truly resonate.
            </p>
          </div>
          <div className="about-page-right">
            <img src="/assets/about/about1.png" alt="About Bee Concept" />
          </div>
        </div>
      </div>

      <section className="video-section">
        <video autoPlay muted loop playsInline>
          <source src="/assets/videos/about-video.mp4" type="video/mp4" />
        </video>
      </section>

      <section className="studio-section">
        <div className="studio-container">
          <div className="studio-left">
            <h2>
              Our Bee Concept<br />
              Studio
            </h2>
            <p>We inform you soon</p>
            <h4>Studio Address</h4>
            <p>We inform you soon</p>
            <Link to="/contact" className="direction-btn">Get Directions</Link>
          </div>
          <div className="studio-right">
            <img src="/assets/about/studio.png" alt="Bee Concept Studio" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
