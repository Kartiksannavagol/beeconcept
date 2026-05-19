import React, { useState, useEffect, useRef } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';
import "../../styles/magazine.css";

/* ── ICONS ─────────────────────────────────────────────────────── */
const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J0HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT";

/* ── PROJECTS DATA ───────────────────────────────────────────────── */
const ALL_PROJECTS = [
  { id: 2,  title: "Kalpa",          year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-D3jkv_mG.mp4",         pagePath: "/kalpa" },
  { id: 3,  title: "Logo Designs",   year: "2022", categories: ["Branding"],                                        videoPath: "/assets/1-BvQ5gUh-.mp4",         pagePath: "/logo" },
  { id: 4,  title: "Package design", year: "2023", categories: ["3D Renders", "Animation", "Package"],              videoPath: "/assets/1-OXpAWiZu.mp4",         pagePath: "/package" },
  { id: 5,  title: "3D",             year: "2023", categories: ["3D Renders", "Animation"],                         videoPath: "/assets/h3d-C_AVKx8c.mp4",       pagePath: "/3d" },
  { id: 6,  title: "Website Design", year: "2023", categories: ["Web Design", "Interface", "Ui/Ux"],                videoPath: "/assets/work6.mp4", pagePath: "/website" },
  { id: 7,  title: "UI/UX Projects", year: "2023", categories: ["Ui/Ux"],                                           videoPath: "/assets/01-W49LDOUJ.mp4",        pagePath: "/uiux" },
  { id: 9,  title: "Title Design",   year: "2023", categories: ["Title Design"],                                    videoPath: "/assets/htitle-S7xOcvJ7.mp4",    pagePath: "/titledesign" },
  { id: 10, title: "Sterkros",       year: "2023", categories: ["Branding", "3D Renders", "Package"],              videoPath: "/assets/1-6VgHGL0U.mp4",         pagePath: "/sterkros" },
];

/* ── PROJECT CARD ────────────────────────────────────────────────── */
const ProjectCard = ({ year, title, categories, videoPath, pagePath }) => (
  <div className="mgf-card">
    <Link
      to={pagePath}
      className="mgf-card__media"
      onClick={() => window.scrollTo(0, 0)}
    >
      <video
        className="mgf-card__video"
        muted loop autoPlay playsInline
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      >
        <source src={videoPath} type="video/mp4" />
      </video>
      <div className="mgf-card__overlay">
        <div className="mgf-card__tags">
          {categories.map((cat, i) => (
            <span key={i} className="mgf-card__tag">{cat}</span>
          ))}
        </div>
        <button className="mgf-card__arrow-btn">
          <img src={CARD_ARROW_ICON} alt="Open project" className="mgf-card__arrow-icon" />
        </button>
      </div>
    </Link>
    <div className="mgf-card__meta">
      {year}&nbsp;&nbsp;•&nbsp;&nbsp;{title}
    </div>
  </div>
);

/* ── MORE GOOD STUFF ─────────────────────────────────────────────── */
const MoreGoodStuff = () => {
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    const shuffled = [...ALL_PROJECTS].sort(() => Math.random() - 0.5);
    setProjects(shuffled.slice(0, 2));
  }, []);
  return (
    <div className="mgf-section">
      <div className="mgf-section__inner">
        <div className="mgf-header">
          <div className="mgf-header__label">• More Good Stuff</div>
          <div className="mgf-header__row">
            <h1 className="mgf-header__title">Latest From <br /> Our Studio</h1>
            <a href="/#work" className="mgf-browse-btn">Browse our work</a>
          </div>
        </div>
        <div className="mgf-grid">
          {projects.map((p) => (
            <ProjectCard key={p.id} year={p.year} title={p.title}
              categories={p.categories} videoPath={p.videoPath} pagePath={p.pagePath} />
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── SCROLL INDICATOR ────────────────────────────────────────────── */
const ScrollIndicator = () => (
  <div className="mag-scroll-indicator">
    <div className="mag-scroll-indicator__mouse">
      <div className="mag-scroll-indicator__dot" />
    </div>
    <div className="mag-scroll-indicator__arrow" />
  </div>
);

/* ── REGULAR FULL-WIDTH MOCKUP ───────────────────────────────────── */
const FullMockup = ({ src, alt = "" }) => (
  <section className="mag-fullmockup">
    <img className="mag-fullmockup__img" src={src} alt={alt} draggable={false} />
  </section>
);

/* ================================================================
   SCROLL GALLERY — sticky frame, images swap one-by-one on scroll.

   How it works:
   • Outer wrapper is  (images.length × 100vh)  tall — gives scroll room.
   • Inner .sticky div stays pinned at top:0, height:100vh — the "screen".
   • On every scroll event, we read how far the user has scrolled into the
     outer wrapper and derive an index (0 … N-1).
   • Active slide fades in; inactive slides are opacity:0 behind it.
   • The scroll indicator stays visible throughout.
   ================================================================ */
const ScrollGallery = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!wrapperRef.current) return;
      const rect     = wrapperRef.current.getBoundingClientRect();
      const scrolled = -rect.top;                           // px scrolled into wrapper
      const step     = window.innerHeight;                  // each image gets 1 viewport of scroll
      const raw      = Math.floor(scrolled / step);
      const idx      = Math.max(0, Math.min(raw, images.length - 1));
      setActiveIndex(idx);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // set correct index on mount
    return () => window.removeEventListener("scroll", onScroll);
  }, [images.length]);

  return (
    /* outer — tall enough to scroll through every image */
    <div
      ref={wrapperRef}
      className="mag-scrollgallery"
      style={{ height: `${images.length * 100}vh` }}
    >
      {/* sticky viewport — stays fixed while you scroll outer */}
      <div className="mag-scrollgallery__sticky">

        {images.map((img, i) => (
          <div
            key={i}
            className={`mag-scrollgallery__slide${i === activeIndex ? " is-active" : ""}`}
          >
            <img
              src={img.src}
              alt={img.alt || `Book mockup ${i + 1}`}
              className="mag-scrollgallery__img"
              draggable={false}
            />
          </div>
        ))}

        <ScrollIndicator />
      </div>
    </div>
  );
};

/* ── BOOK MOCKUP IMAGES for the scroll gallery ───────────────────── */
const BOOK_IMAGES = [
  { src: "/assets/6-BaCoijsT.jpg", alt: "Amma Autograph — front and back" },
  { src: "/assets/7-NwYKiU6h.jpg", alt: "Amma Autograph — angled stack" },
  { src: "/assets/8-FebUns-M.jpg", alt: "Sanditaranga book cover" },
  { src: "/assets/9-B1ne7S-W.jpg", alt: "Kottlu Huttidavara Baduku" },
];

/* ================================================================
   Main Magazine page
   ================================================================ */
const Magazine = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="mag-root">
      <Header isLoading={false} />

      <div className="mag-page">

        {/* ── SECTION 1: HERO — video left / text right ── */}
        <section className="mag-hero">
          <div className="mag-hero__media">
            {/* Set src to your actual hero video path */}
            <video
              className="mag-hero__video"
              src="/assets/case 08-B0n0VsS3.mp4"
              autoPlay muted loop playsInline
              draggable={false}
            />
          </div>
          <div className="mag-hero__content">
            <h1 className="mag-hero__title">
              Magazine and <br /> books layout <br /> design
            </h1>
            <p className="mag-hero__desc">
              Bee concept<sup>®</sup> crafted a sophisticated Cover Page Design.
            </p>
            <div className="mag-hero__scope">
              <p className="mag-hero__scope-title">Bee concept<sup>®</sup> Scope of Work:</p>
              <ul className="mag-hero__scope-list">
                <li>• Book Layouts</li>
                <li>• Magazine Layouts</li>
                <li>• Cover Design</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: FULL-WIDTH — fan of book covers ── */}
        <FullMockup src="/assets/1-sEfqLYJc.jpg" alt="All book covers spread" />

        {/* ── SECTION 3: 2-COLUMN GRID — books on furniture ── */}
        <section className="mag-grid-section">
          <div className="mag-grid-row">
            <div className="mag-grid-row__col">
              <img className="mag-grid-row__img" src="/assets/2-C-34dDDN.jpg" alt="Books on geometric table" draggable={false} />
            </div>
            <div className="mag-grid-row__col">
              <img className="mag-grid-row__img" src="/assets/4-WlTisO0I.jpg" alt="Books on curved table" draggable={false} />
            </div>
          </div>
        </section>

        {/* ── SECTION 4: 2-COLUMN GRID — more furniture shots ── */}
        <section className="mag-grid-section">
          <div className="mag-grid-row">
            <div className="mag-grid-row__col">
              <img className="mag-grid-row__img" src="/assets/3-C8SVdoVr.jpg" alt="Books on marble table" draggable={false} />
            </div>
            <div className="mag-grid-row__col">
              <img className="mag-grid-row__img" src="/assets/5-GpKgBcYA.jpg" alt="Books on wooden table" draggable={false} />
            </div>
          </div>
        </section>

        {/* ── SCROLL GALLERY — sticky frame, images swap 1-by-1 on scroll ──
             Add / remove items from BOOK_IMAGES above to control which
             images appear and in what order.                             ── */}
        <ScrollGallery images={BOOK_IMAGES} />

        {/* ── MORE GOOD STUFF ── */}
        <MoreGoodStuff />

      </div>

      <Footer />
    </div>
  );
};

export default Magazine;
