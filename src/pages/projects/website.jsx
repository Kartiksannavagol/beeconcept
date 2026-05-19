import React, { useState, useEffect } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';
import "../../styles/website.css";

/* ── ICONS (embedded — no separate files needed) ─────────────────── */
const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J0HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT";

/* ── PROJECTS DATA ───────────────────────────────────────────────── */
const ALL_PROJECTS = [
  { id: 2,  title: "Kalpa",          year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-D3jkv_mG.mp4",         pagePath: "/kalpa" },
  { id: 3,  title: "Logo Designs",   year: "2022", categories: ["Branding"],                                        videoPath: "/assets/1-BvQ5gUh-.mp4",         pagePath: "/logo" },
  { id: 4,  title: "Package design", year: "2023", categories: ["3D Renders", "Animation", "Package"],              videoPath: "/assets/1-OXpAWiZu.mp4",         pagePath: "/package" },
  { id: 5,  title: "3D",             year: "2023", categories: ["3D Renders", "Animation"],                         videoPath: "/assets/h3d-C_AVKx8c.mp4",       pagePath: "/3d" },
  { id: 7,  title: "UI/UX Projects", year: "2023", categories: ["Ui/Ux"],                                           videoPath: "/assets/01-W49LDOUJ.mp4",        pagePath: "/uiux" },
  { id: 8,  title: "Magazines",      year: "2023", categories: ["Magazine", "Cover Page", "Layout"],                videoPath: "/assets/work8.mp4", pagePath: "/magazine" },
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
            <h1 className="mgf-header__title">
              Latest From <br /> Our Studio
            </h1>
            <a href="/#work" className="mgf-browse-btn">
              Browse our work
            </a>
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

/* ================================================================
   Main Website Design page
   ================================================================ */
const WebsiteDesign = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="bg-beebg min-h-screen pt-20 flex flex-col">
      <Header isLoading={false} />

      <div className="web-page flex-grow">

        {/* ── SECTION 1: HERO — desktop mockup video left / text right ── */}
        <section className="web-hero">
          <div className="web-hero__media">
            <video
              className="web-hero__video"
              src="/assets/case06-C3hHcCoS.mp4"
              autoPlay muted loop playsInline
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
            />
          </div>
          <div className="web-hero__content">
            <h1 className="web-hero__title">Website Design</h1>
            <p className="web-hero__desc">
              Bee concept<sup>®</sup> crafted a sophisticated Cover Page Design.
            </p>
            <div className="web-hero__scope">
              <p className="web-hero__scope-title">Bee concept<sup>®</sup> Scope of Work:</p>
              <ul className="web-hero__scope-list">
                <li>• Book Layouts</li>
                <li>• Magazine Layouts</li>
                <li>• Cover Design</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: TABLET / iPad MOCKUP VIDEO (full width) ── */}
        <section className="web-device-section">
  <video
    className="web-device-video"
    autoPlay
    muted
    loop
    playsInline
  >
    <source src="/assets/website-BYXFn_Pr.mp4" type="video/mp4" />
  </video>
</section>

        {/* ── SECTION 3: PROJECT PREVIEW + CHALLENGES & SOLUTION TEXT ── */}
        <section className="web-text-section">
          <div className="web-text-block">
            <h2 className="web-text-block__title">Project Preview</h2>
            <p className="web-text-block__body">
              a premium online meat shop, sought a comprehensive overhaul of its website to
              better represent itself as a modern, customer-focused, and quality-driven
              marketplace for fresh and hygienic meat products. The revamp focused on
              emphasizing their full spectrum of offerings Fresh Chicken, Tender Mutton,
              Succulent Seafood, Ready-to-Cook Delights, and Gourmet Cuts. Our task was to
              create a vibrant, interactive website that reflects [MeatMart]'s commitment
              to quality, convenience, and customer satisfaction.
            </p>
          </div>
          <div className="web-text-block">
            <h2 className="web-text-block__title">Challenges and Solution</h2>
            <p className="web-text-block__body">
              The challenge was to create a visually appealing website that effectively
              communicated MeatMart wide range of offerings. The company needed a platform
              that was not only informational but also engaging and user-friendly to cater
              to diverse customer preferences for fresh, high-quality meat products.
            </p>
          </div>
        </section>

        {/* ── SECTION 4: 3D PERSPECTIVE VIDEO (full width) ── */}
        <section className="web-device-section">
         <img
  className="web-device-video"
  src="/assets/section-CVbNelWM.png"
  alt="Website showcase"
/>
        </section>

        {/* ── SECTION 5: OVERLAPPING MOCKUP IMAGES — pair 1 ── */}
        <section className="web-overlap-section">
          <div className="web-overlap">
            <img
              className="web-overlap__img web-overlap__img--front"
              src="/assets/Meat1-Cj15UVjp.jpg"
              alt="Website dish page mockup"
              draggable={false}
            />
            <img
              className="web-overlap__img web-overlap__img--back"
              src="/assets/Meat 2-95MG0yyG.jpg"
              alt="Website chef page mockup"
              draggable={false}
            />
          </div>
        </section>

        {/* ── SECTION 8: MORE GOOD STUFF ── */}
        <MoreGoodStuff />

      </div>

      <Footer />
    </div>
  );
};

export default WebsiteDesign;
