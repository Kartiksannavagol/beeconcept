import React, { useState, useEffect } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';
import "../../styles/logo.css";

/* ── CARD ARROW ICON (base64 — same as original) ─────────────────── */
const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J4HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT";

/* ── ALL PROJECTS (for More Good Stuff section) ─────────────────────── */
const ALL_PROJECTS = [
  { id: 2,  title: "Kalpa",          year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-D3jkv_mG.mp4",         pagePath: "/kalpa" },
  { id: 4,  title: "Package design", year: "2023", categories: ["3D Renders", "Animation", "Package"],              videoPath: "/assets/1-OXpAWiZu.mp4",         pagePath: "/package" },
  { id: 5,  title: "3D",             year: "2023", categories: ["3D Renders", "Animation"],                         videoPath: "/assets/h3d-C_AVKx8c.mp4",       pagePath: "/3d" },
  { id: 6,  title: "Website Design", year: "2023", categories: ["Web Design", "Interface", "Ui/Ux"],                videoPath: "/assets/work6.mp4", pagePath: "/website" },
  { id: 7,  title: "UI/UX Projects", year: "2023", categories: ["Ui/Ux"],                                           videoPath: "/assets/01-W49LDOUJ.mp4",        pagePath: "/uiux" },
  { id: 8,  title: "Magazines",      year: "2023", categories: ["Magazine", "Cover Page", "Layout"],                videoPath: "/assets/work8.mp4", pagePath: "/magazine" },
];

/* ── LOGO VIDEO ROWS (5 rows × 2 videos) ────────────────────────────── */
const LOGO_ROWS = [
  [
    { id: 1, src: "/assets/2-AlqZvNnc.mp4", label: "Adoinis",          labelBg: "#84848430", labelColor: "#ffffff" },
    { id: 2, src: "/assets/3-B8RDmE3S.mp4", label: "Brand Lady",       labelBg: "#84848430", labelColor: "#ffffff" },
  ],
  [
    { id: 3, src: "/assets/4-C5vrYtBT.mp4", label: "Finoda",           labelBg: "#84848430", labelColor: "#ffffff" },
    { id: 4, src: "/assets/5-BNV89015.mp4", label: "Sterkros",         labelBg: "#84848430", labelColor: "#ffffff" },
  ],
  [
    { id: 5, src: "/assets/6-BjQa42-h.mp4", label: "Jewellery",        labelBg: "#8181817b", labelColor: "#171717" },
    { id: 6, src: "/assets/7-BaNsWhv1.mp4", label: "N.C.J.C",          labelBg: "#8181817b", labelColor: "#171717" },
  ],
  [
    { id: 7, src: "/assets/8-naT_51LJ.mp4", label: "Together we Grow", labelBg: "#8181817b", labelColor: "#171717" },
    { id: 8, src: "/assets/9-B8XNaW10.mp4", label: "Prakrita",         labelBg: "#8181817b", labelColor: "#171717" },
  ],
  [
    { id: 9,  src: "/assets/10-CGK1EXDk.mp4", label: "Om Enterprises", labelBg: "#8181817b", labelColor: "#171717" },
    { id: 10, src: "/assets/11-Cti9PQAB.mp4", label: "Kalpa",          labelBg: "#1b671f7c", labelColor: "#ffffff" },
  ],
];

/* ── PROJECT CARD ────────────────────────────────────────────────────── */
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

/* ── MORE GOOD STUFF ─────────────────────────────────────────────────── */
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

/* ── MAIN LOGO PAGE ──────────────────────────────────────────────────── */
const LogoPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
  <div className="logo-page-bg">
    <Header isLoading={false} />

    <div className="logo-page-body">

      {/* ── HERO: video left + text right ─── */}
      <div className="logo-hero-container">
        <div className="logo-hero-inner">

          {/* Left — video */}
          <div className="logo-hero-left">
            <div className="logo-hero-video-box">
              <video
                className="logo-hero-video"
                src="/assets/1-BvQ5gUh-.mp4"
                autoPlay muted loop playsInline
                disablePictureInPicture
                controlsList="nodownload nofullscreen noremoteplayback"
              />
            </div>
          </div>

          {/* Right — text */}
          <div className="logo-hero-right">
            <h1 className="logo-hero-title">Logo Design</h1>
            <p className="logo-hero-desc">
              Bee concept<sup>®</sup> crafted the logo design, thoughtfully selecting
              typography, colors, symbols, and visual elements to reflect the brand
              identity, incorporating thematic graphics and creative accents for a
              strong visual impact.
            </p>
            <div className="logo-hero-scope">
              <p className="logo-hero-scope-title">
                Bee concept<sup>®</sup> Scope of Work:
              </p>
              <ul className="logo-hero-scope-list">
                <li>• Book Layouts</li>
                <li>• Magazine Layouts</li>
                <li>• Cover Design</li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* ── VIDEO GRID ─── */}
      <div className="logo-grid-outer">
        {LOGO_ROWS.map((row, ri) => (
          <div key={ri} className="logo-grid-row">
            {row.map((item) => (
              <div key={item.id} className="logo-grid-item">
                <video
                  className="logo-grid-video"
                  src={item.src}
                  autoPlay muted loop playsInline
                  disablePictureInPicture
                  controlsList="nodownload nofullscreen noremoteplayback"
                />
                <div
                  className="logo-grid-label"
                  style={{ backgroundColor: item.labelBg, color: item.labelColor }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* ── MORE GOOD STUFF ─── */}
      <MoreGoodStuff />

    </div>

    <Footer />
  </div>
  );
};

export default LogoPage;
