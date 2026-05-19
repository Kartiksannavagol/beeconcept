import React, { useState, useEffect, useRef } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';
import "../../styles/3D.css";

const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J0HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT";

const ALL_PROJECTS = [
  { id: 2,  title: "Kalpa",          year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-D3jkv_mG.mp4",      pagePath: "/kalpa" },
  { id: 3,  title: "Logo Designs",   year: "2022", categories: ["Branding"],                                        videoPath: "/assets/1-BvQ5gUh-.mp4",      pagePath: "/logo" },
  { id: 4,  title: "Package design", year: "2023", categories: ["3D Renders", "Animation", "Package"],              videoPath: "/assets/1-OXpAWiZu.mp4",      pagePath: "/package" },
  { id: 6,  title: "Website Design", year: "2023", categories: ["Web Design", "Interface", "Ui/Ux"],                videoPath: "/assets/work6.mp4",           pagePath: "/website" },
  { id: 7,  title: "UI/UX Projects", year: "2023", categories: ["Ui/Ux"],                                           videoPath: "/assets/01-W49LDOUJ.mp4",     pagePath: "/uiux" },
  { id: 8,  title: "Magazines",      year: "2023", categories: ["Magazine", "Cover Page", "Layout"],                videoPath: "/assets/work8.mp4",           pagePath: "/magazine" },
  { id: 9,  title: "Title Design",   year: "2023", categories: ["Title Design"],                                    videoPath: "/assets/htitle-S7xOcvJ7.mp4", pagePath: "/titledesign" },
  { id: 10, title: "Sterkros",       year: "2023", categories: ["Branding", "3D Renders", "Package"],               videoPath: "/assets/1-6VgHGL0U.mp4",      pagePath: "/sterkros" },
];

const ProjectCard = ({ year, title, categories, videoPath, pagePath }) => (
  <div className="mgf-card">
    <Link to={pagePath} className="mgf-card__media" onClick={() => window.scrollTo(0, 0)}>
      <video
        className="mgf-card__video"
        muted
        loop
        autoPlay
        playsInline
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
        <button className="mgf-card__arrow-btn" aria-label="Open project">
          <img src={CARD_ARROW_ICON} alt="" className="mgf-card__arrow-icon" />
        </button>
      </div>
    </Link>
    <div className="mgf-card__meta">{year}&nbsp;&nbsp;•&nbsp;&nbsp;{title}</div>
  </div>
);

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
            <h2 className="mgf-header__title">Latest From <br /> Our Studio</h2>
            <a href="/#work" className="mgf-browse-btn">Browse our work</a>
          </div>
        </div>
        <div className="mgf-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              year={project.year}
              title={project.title}
              categories={project.categories}
              videoPath={project.videoPath}
              pagePath={project.pagePath}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const ScrollIndicator = () => (
  <div className="td-scroll-indicator" aria-hidden="true">
    <div className="td-scroll-indicator__mouse">
      <div className="td-scroll-indicator__dot" />
    </div>
    <div className="td-scroll-indicator__arrow" />
  </div>
);

const ScrollGallery = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!wrapperRef.current) return;
      const rect     = wrapperRef.current.getBoundingClientRect();
      const scrolled = -rect.top;
      const step     = window.innerHeight;
      const raw      = Math.floor(scrolled / step);
      const idx      = Math.max(0, Math.min(raw, images.length - 1));
      setActiveIndex(idx);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [images.length]);

  return (
    <div
      ref={wrapperRef}
      className="td-scrollgallery"
      style={{ height: `${images.length * 110}vh` }}
    >
      <div className="td-scrollgallery__sticky">
        {images.map((img, i) => (
          <div
            key={i}
            className={`td-scrollgallery__slide${i === activeIndex ? " is-active" : ""}`}
            aria-hidden={i !== activeIndex}
          >
            <img
              src={img.src}
              alt={img.alt || `3D render ${i + 1}`}
              className="td-scrollgallery__img"
              draggable={false}
            />
          </div>
        ))}
        <ScrollIndicator />
      </div>
    </div>
  );
};

const RENDER_IMAGES = [
  { src: "/assets/11-D_7xxi9w.png", alt: "3D Architecture full view 1" },
  { src: "/assets/6-B8t6h_er.png",  alt: "3D Architecture full view 2" },
  { src: "/assets/7-sYFPrm-r.png",  alt: "3D Architecture full view 3" },
  { src: "/assets/8-Djiisyvp.png",  alt: "3D Architecture full view 4" },
  { src: "/assets/9-CN4ekH8c.png",  alt: "3D Architecture full view 5" },
  { src: "/assets/11-D_7xxi9w.png", alt: "3D Architecture full view 6" },
];

const ThreeD = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-beebg min-h-screen pt-20 flex flex-col">
      <Header isLoading={false} />
      <main className="td-page flex-grow">

        {/* ── HERO ─────────────────────────────── */}
        <section className="td-hero">
          <div className="td-hero__media">
            <video
              className="td-hero__img"
              autoPlay
              muted
              loop
              playsInline
              draggable={false}
            >
              <source src="/assets/h3d-C_AVKx8c.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="td-hero__content">
            <h1 className="td-hero__title">3D Architecture</h1>
            <p className="td-hero__desc">
              Bee concept<sup>®</sup> crafted the interior design, considering the choice
              of materials, color schemes, textures, and decor that align with the chosen
              theme. Add details such as bar equipment, signage, artwork, mirrors, shelves,
              and any thematic elements to enhance the ambiance.
            </p>
            <div className="td-hero__scope">
              <p className="td-hero__scope-title">Bee concept<sup>®</sup> Scope of Work:</p>
              <ul className="td-hero__scope-list">
                <li>• 3D Design</li>
                <li>• Models</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── IMAGE GRID ROW 1 ──────────────────── */}
        <section className="td-grid-section" aria-label="3D render gallery row 1">
          <div className="td-grid-row">
            <div className="td-grid-row__col">
              <img
                className="td-grid-row__img"
                src="/assets/1-D_fV7xoM.png"
                alt="3D render 1"
                draggable={false}
                loading="lazy"
              />
            </div>
            <div className="td-grid-row__col">
              <img
                className="td-grid-row__img"
                src="/assets/2-B4zDe75G.png"
                alt="3D render 2"
                draggable={false}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* ── IMAGE GRID ROW 2 ──────────────────── */}
        <section className="td-grid-section" aria-label="3D render gallery row 2">
          <div className="td-grid-row">
            <div className="td-grid-row__col">
              <img
                className="td-grid-row__img"
                src="/assets/3-Kde3-4MM.png"
                alt="3D render 3"
                draggable={false}
                loading="lazy"
              />
            </div>
            <div className="td-grid-row__col">
              <img
                className="td-grid-row__img"
                src="/assets/4-a5S7QTrC.png"
                alt="3D render 4"
                draggable={false}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* ── SCROLL GALLERY ────────────────────── */}
        <ScrollGallery images={RENDER_IMAGES} />

        {/* ── MORE GOOD STUFF ───────────────────── */}
        <MoreGoodStuff />

      </main>
      <Footer />
    </div>
  );
};

export default ThreeD;