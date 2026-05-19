import React, { useState, useEffect } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';
import "../../styles/titledesign.css";

/* ── ICONS ─────────────────────────────────────────────────────── */
const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J0HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT";

/* ── PROJECTS DATA ───────────────────────────────────────────────── */
const ALL_PROJECTS = [
  { id: 2,  title: "Kalpa",          year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-D3jkv_mG.mp4",         pagePath: "/kalpa" },
  { id: 3,  title: "Logo Designs",   year: "2022", categories: ["Branding"],                                        videoPath: "/assets/1-BvQ5gUh-.mp4",         pagePath: "/logo" },
  { id: 4,  title: "Package design", year: "2023", categories: ["3D Renders", "Animation", "Package"],              videoPath: "/assets/1-OXpAWiZu.mp4",         pagePath: "/package" },
  { id: 5,  title: "3D",             year: "2023", categories: ["3D Renders", "Animation"],                         videoPath: "/assets/h3d-C_AVKx8c.mp4",       pagePath: "/3d" },
  { id: 6,  title: "Website Design", year: "2023", categories: ["Web Design", "Interface", "Ui/Ux"],                videoPath: "/assets/work6.mp4",              pagePath: "/website" },
  { id: 7,  title: "UI/UX Projects", year: "2023", categories: ["Ui/Ux"],                                           videoPath: "/assets/01-W49LDOUJ.mp4",        pagePath: "/uiux" },
  { id: 8,  title: "Magazines",      year: "2023", categories: ["Magazine", "Cover Page", "Layout"],                videoPath: "/assets/work8.mp4",              pagePath: "/magazine" },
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

/* ── MORE GOOD STUFF SECTION ─────────────────────────────────────── */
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
  <div className="td-scroll-indicator">
    <div className="td-scroll-indicator__mouse">
      <div className="td-scroll-indicator__dot" />
    </div>
    <div className="td-scroll-indicator__arrow" />
  </div>
);

/* ── FULL-WIDTH MOCKUP — image fills edge to edge ────────────────── */
const FullMockup = ({ src, alt = "" }) => (
  <section className="td-fullmockup">
    <img className="td-fullmockup__img" src={src} alt={alt} draggable={false} />
    <ScrollIndicator />
  </section>
);

/* ================================================================
   Main Title Design page
   ================================================================ */
const TitleDesign = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="td-root">
      <Header isLoading={false} />

      <div className="td-page">

        {/* ── SECTION 1: HERO — video left / text right ── */}
        <section className="td-hero">
          <div className="td-hero__media">
            <video
              className="td-hero__video"
              autoPlay muted loop playsInline
            >
              <source src="/assets/htitle-S7xOcvJ7.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="td-hero__content">
            <h1 className="td-hero__title">Cover Design</h1>
            <p className="td-hero__desc">
              Bee concept<sup>®</sup> crafted a sophisticated Cover Page Design.
            </p>
            <div className="td-hero__scope">
              <p className="td-hero__scope-title">Bee concept<sup>®</sup> Scope of Work:</p>
              <ul className="td-hero__scope-list">
                <li>• Title Design</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: FULL-WIDTH — Suryaputra Mahavir title design ──
             Image fills edge to edge with padding frame on dark bg.         ── */}
        <FullMockup src="/assets/1-DnQRdr9x.jpg" alt="Suryaputra Mahavir title design" />

        {/* ── SECTION 3: ASYMMETRIC GRID ──────────────────────────────────
             LEFT column  → 1 tall image spanning the full section height
                             (purple "FLOP" sunburst title)
             RIGHT column → 2 images stacked vertically with a gap
                             top:    teal bg "Baduku Lifu..." title
                             bottom: dark bg "Samaya" title with wings         ── */}
        <section className="td-grid-section td-grid-section--asym">
          <div className="td-grid-row td-grid-row--asym">

            {/* LEFT — 1 tall image */}
            <div className="td-grid-row__col td-grid-row__col--tall">
              <img
                className="td-grid-row__img td-grid-row__img--fill"
                src="/assets/2-Cnth9VaO.jpg"
                alt="FLOP title design"
                draggable={false}
              />
            </div>

            {/* RIGHT — 2 images stacked */}
            <div className="td-grid-row__col td-grid-row__col--stacked">
              <img
                className="td-grid-row__img td-grid-row__img--fill"
                src="/assets/3-C8SVdoVr.jpg"
                alt="Baduku Lifu title design"
                draggable={false}
              />
              <img
                className="td-grid-row__img td-grid-row__img--fill"
                src="/assets/4-DrJq6JuF.jpg"
                alt="Samaya title design"
                draggable={false}
              />
            </div>

          </div>
        </section>

        {/* ── SECTION 9: MORE GOOD STUFF ── */}
        <MoreGoodStuff />

      </div>

      <Footer />
    </div>
  );
};

export default TitleDesign;
