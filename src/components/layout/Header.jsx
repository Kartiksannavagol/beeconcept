import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const NAV = [
  { label: 'Home',       path: '/' },
  { label: 'About Us',   path: '/about' },
  { label: 'Works',      path: '/#work' },
  { label: 'Services',   path: '/service' },
  { label: 'Contact',    path: '/contact' },
];

export default function Header({ isLoading = false }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showHeader, setShowHeader] = useState(true);

  const isHome = pathname === '/';
  const transparent = isHome && !scrolled;
  const dark = !transparent;

  const textColor     = dark ? 'text-white'       : 'text-[#181717]';
  const hoverColor    = dark ? 'hover:text-gray-300' : 'hover:text-gray-800';
  const hamburgerColor = dark ? 'text-white'       : 'text-[#181717]';

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const curr = window.scrollY;
      setScrolled(curr > 0);
      setShowHeader(curr < lastScrollY);
      lastScrollY = curr;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, path) => {
  e.preventDefault();
  setMobileOpen(false);

  // HASH SECTION LINKS
  if (path.includes('#')) {

    const [route, hash] = path.split('#');

    // From another page
    if (pathname !== route && route) {

      navigate(path);

    } else {

      // Same page scroll
      document.getElementById(hash)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

    }

  } else {

    // NORMAL PAGES
    navigate(path);

    // Scroll to top after page change
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }, 100);

  }
};

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${transparent ? 'bg-transparent' : 'bg-beeblack'}
        ${showHeader ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="flex justify-between items-center px-6 sm:px-8 md:px-16 lg:px-24 py-3">
        <img
          className="w-24 sm:w-28 lg:w-32 cursor-pointer"
          src={dark ? '/assets/logo1-DYUPcg92.png' : '/assets/logo-Bk4tGk3_.png'}
          alt="BeeConcept logo"
          onClick={() => navigate('/')}
        />

        {/* Desktop nav */}
        <ul className={`hidden md:flex font-Poppins-Regular space-x-8 xl:space-x-20 text-lg xl:text-xl ${textColor}`}>
          {NAV.map(item => (
            <li key={item.label}>
              <a
                href={item.path}
                onClick={e => handleNavClick(e, item.path)}
                className={`${textColor} ${hoverColor} transition-colors duration-200 cursor-pointer`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className={`${hamburgerColor} md:hidden focus:outline-none`}
          onClick={() => setMobileOpen(o => !o)}
        >
          <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round"
            strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen
              ? <path d="M6 18L18 6M6 6l12 12" />
              : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out
        ${mobileOpen ? 'max-h-screen backdrop-blur-md bg-beeblack/90' : 'max-h-0'}`}>
        <ul className="flex flex-col py-4">
          {NAV.map(item => (
            <li key={item.label}>
              <a
                href={item.path}
                onClick={e => handleNavClick(e, item.path)}
                className="block px-8 py-3 text-white font-Poppins-Regular text-lg hover:text-beeyellow transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
