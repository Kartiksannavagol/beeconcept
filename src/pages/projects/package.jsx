import React, { useState, useEffect } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';
import "../../styles/package.css";

/* ── CARD ARROW ICON (base64 — same as original) ─────────────────── */
const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J4HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT";

/* ── ALL PROJECTS (for More Good Stuff) ──────────────────────────── */
const ALL_PROJECTS = [
  { id: 2,  title: "Kalpa",          year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-D3jkv_mG.mp4",         pagePath: "/kalpa" },
  { id: 3,  title: "Logo Designs",   year: "2022", categories: ["Branding"],                                        videoPath: "/assets/1-BvQ5gUh-.mp4",         pagePath: "/logo" },
  { id: 5,  title: "3D",             year: "2023", categories: ["3D Renders", "Animation"],                         videoPath: "/assets/h3d-C_AVKx8c.mp4",       pagePath: "/3d" },
  { id: 6,  title: "Website Design", year: "2023", categories: ["Web Design", "Interface", "Ui/Ux"],                videoPath: "/assets/work6.mp4", pagePath: "/website" },
  { id: 7,  title: "UI/UX Projects", year: "2023", categories: ["Ui/Ux"],                                           videoPath: "/assets/01-W49LDOUJ.mp4",        pagePath: "/uiux" },
  { id: 8,  title: "Magazines",      year: "2023", categories: ["Magazine", "Cover Page", "Layout"],                videoPath: "/assets/work8.mp4", pagePath: "/magazine" },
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
        src={videoPath}
        muted loop autoPlay playsInline
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      />
      <div className="mgf-card__overlay">
        <div className="mgf-card__tags">
          {categories.map((cat, i) => (
            <span key={i} className="mgf-card__tag">{cat}</span>
          ))}
        </div>
        <button className="mgf-card__arrow-btn">
          <img
            src={CARD_ARROW_ICON}
            alt="Open project"
            className="mgf-card__arrow-icon"
          />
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
            <h1 className="mgf-header__title">
              Latest From <br /> Our Studio
            </h1>
            <a href="/#work" className="mgf-browse-btn">Browse our work</a>
          </div>
        </div>
        <div className="mgf-grid">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              year={p.year}
              title={p.title}
              categories={p.categories}
              videoPath={p.videoPath}
              pagePath={p.pagePath}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── MAIN PACKAGE PAGE ───────────────────────────────────────────── */
const PackagePage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
  <div className="pkg-page-bg">
    <Header isLoading={false} />

    <div className="pkg-page-body">

      {/* ── SECTION 1: HERO — video left + text right ── */}
      <div className="pkg-hero-container">
        <div className="pkg-hero-inner">

          {/* Left — video  w-full md:w-[54%] */}
          <div className="pkg-hero-left">
            <div className="pkg-hero-video-box">
              <video
                className="pkg-hero-video"
                src="/assets/1-OXpAWiZu.mp4"
                autoPlay muted loop playsInline
                disablePictureInPicture
                controlsList="nodownload nofullscreen noremoteplayback"
              />
            </div>
          </div>

          {/* Right — text  w-full md:w-[46%] */}
          <div className="pkg-hero-right">
            <h1 className="pkg-hero-title">Package Design</h1>
            <p className="pkg-hero-desc">
              Bee concept<sup>®</sup> crafted the logo design, thoughtfully selecting
              typography, colors, symbols, and visual elements to reflect the brand
              identity, incorporating thematic graphics and creative accents for a
              strong visual impact.
            </p>
            <div className="pkg-hero-scope">
              <p className="pkg-hero-scope-title">
                Bee concept<sup>®</sup> Scope of Work:
              </p>
              <ul className="pkg-hero-scope-list">
                <li>• Book Layouts</li>
                <li>• Magazine Layouts</li>
                <li>• Cover Design</li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* ── SECTION 2: IMAGE ROWS ── */}
      {/* px-6 sm:px-8 md:px-16 lg:px-24 */}
      <div className="pkg-imgs-outer">

        {/* Row 1 — 60% left image + 40% right image */}
        {/* md:flex md:justify-between md:items-start */}
        <div className="pkg-img-row-1">
          <div className="pkg-img-col-60">
            {/* h-[30vh] sm:h-[40vh] md:h-[50vh] lg:h-[60vh] xl:h-[80vh] object-cover */}
            <img
              className="pkg-img pkg-img--tall"
              src="/assets/1-CLrcI4Y7.png"
              alt="Package design showcase"
            />
          </div>
          <div className="pkg-img-col-40">
            <img
              className="pkg-img pkg-img--tall"
              src="/assets/2-B5YDxyi_.jpg"
              alt="Package design detail"
            />
          </div>
        </div>

        {/* Row 2 — 40% left + 65% right, each h-[500px] at md+ */}
        {/* md:flex md:justify-between md:items-start md:py-10 */}
        <div className="pkg-img-row-2">
          <div className="pkg-img-col-40b">
            <div className="pkg-img-fixed-box">
              <img
                className="pkg-img pkg-img--fixed"
                src="/assets/3-BFbepURW.jpg"
                alt="Package design mockup"
              />
            </div>
          </div>
          <div className="pkg-img-col-65">
            <div className="pkg-img-fixed-box">
              <img
                className="pkg-img pkg-img--fixed"
                src="/assets/4-DgbVKVIs.jpg"
                alt="Package design render"
              />
            </div>
          </div>
        </div>

      </div>

      {/* ── SECTION 3: MORE GOOD STUFF ── */}
      <MoreGoodStuff />

    </div>

    <Footer />
  </div>
  );
};

export default PackagePage;
