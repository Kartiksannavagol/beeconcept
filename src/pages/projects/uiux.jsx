import React, { useState, useEffect } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link } from 'react-router-dom';
import "../../styles/uiux.css";

/* ── ICONS ────────────────────────────────────────────────────── */
const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J0HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT";

/* ── PROJECTS DATA ────────────────────────────────────────────── */
const ALL_PROJECTS = [
  { id: 2,  title: "Kalpa",          year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-D3jkv_mG.mp4",         pagePath: "/kalpa" },
  { id: 3,  title: "Logo Designs",   year: "2022", categories: ["Branding"],                                        videoPath: "/assets/1-BvQ5gUh-.mp4",         pagePath: "/logo" },
  { id: 4,  title: "Package design", year: "2023", categories: ["3D Renders", "Animation", "Package"],              videoPath: "/assets/1-OXpAWiZu.mp4",         pagePath: "/package" },
  { id: 5,  title: "3D",             year: "2023", categories: ["3D Renders", "Animation"],                         videoPath: "/assets/h3d-C_AVKx8c.mp4",       pagePath: "/3d" },
  { id: 6,  title: "Website Design", year: "2023", categories: ["Web Design", "Interface", "Ui/Ux"],                videoPath: "/assets/work6.mp4",              pagePath: "/website" },
  { id: 8,  title: "Magazines",      year: "2023", categories: ["Magazine", "Cover Page", "Layout"],                videoPath: "/assets/work8.mp4",              pagePath: "/magazine" },
  { id: 9,  title: "Title Design",   year: "2023", categories: ["Title Design"],                                    videoPath: "/assets/htitle-S7xOcvJ7.mp4",    pagePath: "/titledesign" },
  { id: 10, title: "Sterkros",       year: "2023", categories: ["Branding", "3D Renders", "Package"],              videoPath: "/assets/1-6VgHGL0U.mp4",         pagePath: "/sterkros" },
];

/* ── PROJECT CARD ────────────────────────────────────────────── */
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

/* ── MORE GOOD STUFF SECTION ─────────────────────────────────── */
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
   Main UI/UX page
   ================================================================ */
const UiUx = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="uiux-root">
      <Header isLoading={false} />

      <div className="uiux-page">

        {/* ── SECTION 1: HERO — phone mockups left / text right ── */}
        <section className="uiux-hero">
          <div className="uiux-hero__media">
            <video
              className="uiux-hero__img"
              autoPlay muted loop playsInline
              draggable={false}
            >
              <source src="/assets/01-W49LDOUJ.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="uiux-hero__content">
            <h1 className="uiux-hero__title">Kaju Factory <br /> Android App</h1>
            <p className="uiux-hero__desc">
              Bee concept<sup>®</sup> Revamping the ecommerce industry with our
              innovative design solutions!
            </p>
            <div className="uiux-hero__scope">
              <p className="uiux-hero__scope-title">Bee concept<sup>®</sup> Scope of Work:</p>
              <ul className="uiux-hero__scope-list">
                <li>• UI/Ux Design</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: FULL-WIDTH — cashews + phone ── */}
        <section className="uiux-fullmockup">
          <img
            className="uiux-fullmockup__img"
            src="/assets/01-C-_f44QM.jpg"
            alt="Kaju Factory cashews and phone mockup"
            draggable={false}
          />
        </section>

        {/* ── SECTION 3: SINGLE-COLUMN — phones on red bg ── */}
        <section className="uiux-grid-section uiux-grid-section--flush">
          <div className="uiux-grid-row">
            <div className="uiux-grid-row__col">
              <img
                className="uiux-grid-row__img uiux-grid-row__img--wide"
                src="/assets/02-BUTvO-r2.jpg"
                alt="App screens on red background"
                draggable={false}
              />
            </div>
          </div>
        </section>

        {/* ── SECTION 5: DESCRIPTION TEXT ── */}
        <section className="uiux-desc-section">
          <div className="uiux-desc-section__text">
            <p>
              We crafted a cutting-edge e-commerce mobile application exclusively for dry fruits,
              delivering a seamless shopping experience with intuitive navigation, rich visuals, and
              user-friendly features, designed to delight health-conscious customers and elevate their
              journey.
            </p>
          </div>
          <div className="uiux-desc-section__img-wrap">
            <video
              className="uiux-desc-section__img"
              autoPlay muted loop playsInline
              draggable={false}
            >
              <source src="/assets/02-DPh2HnwM.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </section>

        {/* ── SECTION 7: OUR TASK ── */}
        <section className="uiux-text-section">
          <div className="uiux-text-section__inner">
            <h2 className="uiux-text-section__heading">Our Task</h2>
            <p className="uiux-text-section__body">
              Our mission was to completely revamp the digital identity of Kaju Factory while
              celebrating its legacy of premium quality and trust. BeeConcept was entrusted with
              crafting a user-centric mobile application that would not only modernize the brand's
              online presence but also reflect its tradition of excellence.
            </p>
            <p className="uiux-text-section__body">
              It was imperative to design an intuitive, visually engaging interface that would
              seamlessly integrate features like easy product browsing, customization options, and a
              hassle-free checkout experience. The goal was to ensure a smooth and delightful
              transition for loyal customers while attracting new ones, maintaining brand recognition,
              and driving business growth.
            </p>
          </div>
        </section>

        {/* ── SECTION 8: THE CHALLENGE ── */}
        <section className="uiux-text-section">
          <div className="uiux-text-section__inner">
            <h2 className="uiux-text-section__heading">The Challenge</h2>
            <p className="uiux-text-section__body">
              Designing for the Kaju Factory application brought a unique set of challenges. The
              rapidly evolving food and retail market, coupled with the need to bridge traditional
              values with modern digital experiences, required a deep understanding of both the
              brand's heritage and user expectations. One of the major hurdles was simplifying the
              online ordering and customer engagement process without compromising on the essence of
              the brand.
            </p>
            <p className="uiux-text-section__body">
              A subpar user experience at any touchpoint could lead to reduced customer loyalty and
              missed growth opportunities in a highly competitive market.
            </p>
          </div>
        </section>

        {/* ── SECTION 9: DEFINE ── */}
        <section className="uiux-text-section">
          <div className="uiux-text-section__inner">
            <h2 className="uiux-text-section__heading">Define</h2>
            <p className="uiux-text-section__body">
              Our process began with an in-depth analysis of customer personas and the creation of
              detailed purchase journeys tailored to Kaju Factory's target audience. We designed
              intuitive and user-friendly workflows, enabling effortless browsing, quick ordering, and
              seamless tracking of premium dry fruits. Furthermore, we conceptualized and proposed
              innovative, industry-first initiatives aimed at enhancing customer acquisition,
              engagement, and loyalty, ensuring Kaju Factory establishes itself as a leader in the
              premium dry fruits market.
            </p>
          </div>
        </section>

        {/* ── SECTION 10: WIREFRAME PHONES ── */}
        <section className="uiux-wireframe-section">
          <img
            className="uiux-wireframe-section__img"
            src="/assets/03-CiyCvbAx.png"
            alt="Wireframe phone screens"
            draggable={false}
          />
        </section>

        {/* ── SECTION 11: SPLIT — red-orange left / phone right ── */}
        <section className="uiux-split-section">
          <div className="uiux-split-section__left">
            <video
              className="uiux-wireframe-section__img"
              autoPlay muted loop playsInline
              draggable={false}
            >
              <source src="/assets/03-DkVdBE9E.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="uiux-split-section__right">
            <img
              src="/assets/04-C3e1pNEv.jpg"
              alt="Phone mockup"
              draggable={false}
              className="uiux-split-section__img"
            />
          </div>
        </section>

        {/* ── SECTION 13: TYPEFACE ── */}
        <section className="uiux-text-section">
          <div className="uiux-text-section__inner">
            <p className="uiux-text-section__label">• Typeface</p>
            <h2 className="uiux-text-section__font-name">Poppins</h2>
            <h3 className="uiux-text-section__font-subtitle">Why Poppins Typeface for Kaiju Factory?</h3>
            <div className="uiux-text-section__font-block">
              <p className="uiux-text-section__font-point-title">Modern and Clean Aesthetic</p>
              <p className="uiux-text-section__body">
                Poppins is a modern sans-serif typeface that aligns with contemporary design trends.
                Its clean and minimalistic look enhances readability, making it perfect for an online
                shopping app that aims to offer a smooth user experience.
              </p>
            </div>
            <div className="uiux-text-section__font-block">
              <p className="uiux-text-section__font-point-title">Optimized for Digital Interfaces</p>
              <p className="uiux-text-section__body">
                Poppins is specifically designed for digital use, ensuring it looks sharp and legible
                across all devices, whether on a high-resolution smartphone screen or a desktop browser.
              </p>
            </div>
            <p className="uiux-text-section__body">
              Poppins is a modern, clean sans-serif typeface ideal for digital interfaces. Its
              geometric design conveys precision and quality, while its rounded edges add warmth and
              approachability. Optimized for readability and versatility, Poppins reinforces Kaiju
              Factory's premium and user-friendly brand identity.
            </p>
          </div>
        </section>

        {/* ── SECTION 14: FONT WEIGHTS ── */}
        <section className="uiux-text-section">
          <div className="uiux-text-section__inner">
            <div className="uiux-font-weights">
              <span className="uiux-font-weights__sample uiux-font-weights__sample--bold">Aa</span>
              <span className="uiux-font-weights__sample uiux-font-weights__sample--regular">Aa</span>
              <span className="uiux-font-weights__sample uiux-font-weights__sample--light">Aa</span>
            </div>
            <div className="uiux-font-table">
              <div className="uiux-font-table__row">
                <span className="uiux-font-table__label">Tittle</span>
                <span className="uiux-font-table__bar"></span>
                <span className="uiux-font-table__text uiux-font-table__text--bold">We bring you the world's best cashews</span>
                <span className="uiux-font-table__dots">·····················Bold</span>
              </div>
              <div className="uiux-font-table__row">
                <span className="uiux-font-table__label">Subtext</span>
                <span className="uiux-font-table__bar"></span>
                <span className="uiux-font-table__text uiux-font-table__text--medium">Experience the new kajufactory app</span>
                <span className="uiux-font-table__dots">·························Medium</span>
              </div>
              <div className="uiux-font-table__row uiux-font-table__row--spaced">
                <span className="uiux-font-table__label">Tittle</span>
                <span className="uiux-font-table__bar"></span>
                <span className="uiux-font-table__text">We bring you the world's best cashews</span>
                <span className="uiux-font-table__dots">·····················Regular</span>
              </div>
              <div className="uiux-font-table__row">
                <span className="uiux-font-table__label">Subtext</span>
                <span className="uiux-font-table__bar"></span>
                <span className="uiux-font-table__text uiux-font-table__text--light">Experience the new kajufactory app</span>
                <span className="uiux-font-table__dots">·························Light</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 15: COLOR PALETTE ── */}
        <section className="uiux-text-section">
          <div className="uiux-text-section__inner">
            <p className="uiux-text-section__label">• Color</p>
            <img
              src="/assets/05-BWn0MglV.png"
              alt="Color palette"
              draggable={false}
              className="uiux-text-section__img"
            />
          </div>
        </section>

        {/* ── SECTION 16: ICONOGRAPHY & ILLUSTRATIONS ── */}
        <section className="uiux-iconography-section">
          <div className="uiux-iconography-section__inner">
            <img
              src="/assets/iconography.png"
              alt="Iconography and Illustrations"
              draggable={false}
              className="uiux-iconography-section__img"
            />
          </div>
        </section>

        {/* ── SECTION 17: DELIVER — text block ── */}
        <section className="uiux-deliver-section">
          <div className="uiux-deliver-section__text">
            <p className="uiux-deliver-section__label">
              • <strong>Deliver</strong>
            </p>
            <p className="uiux-deliver-section__body">
              We maintained the right balance of colors and elements making
              them look impressive and clickable. after a pleasing and playful
              splash screen, a simplified dashboard loads with clear and clean
              information laid out as per the priority that a user needs.
            </p>
          </div>
        </section>

        {/* ── SECTION 18: STICKY SHOWCASE
             2-col grid of app screens scrolls normally.
             Hand image is position:sticky bottom:0 — stays pinned to the
             bottom of the viewport while the grid scrolls past above it.
        ── */}
        <section className="uiux-showcase">
          <div className="uiux-showcase__inner">

            {/* 2-column grid — each cell is aspect-square, image at 50% width */}
            <div className="uiux-showcase__grid">
              <div className="uiux-showcase__item">
                <img src="/assets/08-B-N6IMQp.jpg" alt="Gallery image 1" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/09-DscRBI0b.jpg" alt="Gallery image 2" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/10-fCk6BtE8.png" alt="Gallery image 3" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/11-IQ19z7T1.jpg" alt="Gallery image 4" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/12-DOaILiPh.jpg" alt="Gallery image 5" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/13-Dt8aiI41.png" alt="Gallery image 6" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/15-bU4aR_9L.jpg" alt="Gallery image 7" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/16-DW5MNPje.png" alt="Gallery image 8" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/17-CtnZgcPL.jpg" alt="Gallery image 9" className="uiux-showcase__img" draggable={false} />
              </div>
              <div className="uiux-showcase__item">
                <img src="/assets/10-fCk6BtE8.png" alt="Gallery image 10" className="uiux-showcase__img" draggable={false} />
              </div>
            </div>

            {/* Hand — sticky bottom-0, pulled up over the grid with negative margin-top */}
            <div className="uiux-showcase__hand-wrap">
              <img
                src="/assets/hand-BxZMEh17.gif"
                alt="Fixed Bottom Image"
                className="uiux-showcase__hand"
                draggable={false}
              />
            </div>

          </div>
        </section>

        {/* ── SECTION 22: THANKS ── */}
        <section className="uiux-thanks-section">
          <p className="uiux-thanks-section__title">THANKS</p>
          <p className="uiux-thanks-section__subtitle">To The Whole Kaiju Factory Team!</p>
        </section>

        {/* ── MORE GOOD STUFF ── */}
        <MoreGoodStuff />

      </div>

      <Footer />
    </div>
  );
};

export default UiUx;
