import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [dark, setDark] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    if (!isHome) {
      setDark(true);
      return;
    }

    setDark(false);

    const handleScroll = () => {
      const aboutSection = document.querySelector('.about-section');
      if (!aboutSection) return;
      const aboutTop = aboutSection.offsetTop;
      setDark(window.scrollY >= aboutTop - 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome, location.pathname]);

  const logoSrc = isHome
    ? (dark ? '/assets/images/icons/logo-white.png' : '/assets/images/icons/logo.png')
    : '/assets/images/icons/logo-white.png';

  return (
    <header className={`header${dark ? ' dark-header' : ''}`}>
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <img src={logoSrc} alt="Bee Concept Logo" />
          </Link>
        </div>
        <nav className="nav">
          <Link to="/" className={dark ? 'white-nav' : ''}>Home</Link>
          <Link to="/about" className={dark ? 'white-nav' : ''}>About Us</Link>
          <Link to="/#works" className={dark ? 'white-nav' : ''}>Works</Link>
          <Link to="/services" className={dark ? 'white-nav' : ''}>Services</Link>
          <Link to="/contact" className={dark ? 'white-nav' : ''}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
