import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <section className="footer-section">
      <div className="back-top">
        <p>I've gone too far, send me back up</p>
        <button onClick={scrollToTop}>↗</button>
      </div>

      <div className="footer-container">
        <div className="footer-left">
          <h2>
            Do you like<br />
            what you see?
          </h2>
          <Link to="/contact">Chat with Us</Link>
        </div>

        <div className="footer-links">
          <h4>Learn</h4>
          <Link to="/about">About Us</Link>
          <Link to="/#about">Our Culture</Link>
          <Link to="#">Our Team</Link>
          <Link to="/#services">Company Values</Link>
          <Link to="/contact">FAQ's</Link>
          <Link to="/#testimonials">Testimonials</Link>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/#works">Works</Link>
          <Link to="/#clients">Clients</Link>
          <Link to="/services">Services</Link>
        </div>

        <div className="footer-links contact-links">
          <h4>Get In Touch</h4>
          <a href="tel:6362260862">6362260862</a>
          <a href="mailto:hellobeeconcept@gmail.com">hellobeeconcept@gmail.com</a>
          <a href="https://www.beeconcept.in" target="_blank" rel="noreferrer" className="website-link">
            www.beeconcept.in
          </a>
        </div>
      </div>

      <div className="footer-big-text">Crafting since 2023</div>

      <footer className="footer-bottom">
        <img src="/assets/logo.png" alt="logo" />
        <p>Copyright 2023 © All rights Reserved. Design by Bee concept</p>
      </footer>
    </section>
  );
}
