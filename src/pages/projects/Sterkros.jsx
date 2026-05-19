import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Header from '../../components/layout/Header.jsx';
import Footer from '../../components/layout/Footer.jsx';
import { Link, useNavigate } from 'react-router-dom';
import "../../styles/Sterkros.css";

/* ── ICONS (embedded — no separate files needed) ─────────────────── */
const ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAAC9CAYAAABVn1QqAAAACXBIWXMAACxLAAAsSwGlPZapAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAxRSURBVHgB7Z3xddPKEocHDv+/3ArQq+BCBZgKbl4FmArIrSCmAkIFCRUEKohfBYEKbCpIbgVzd6xRiji2d9baXa2k33fOkpDIlpE+VqPR7C6Rg5kr125cu+Oaa/kZgWJw5+PctZWen1vX5lQiKlMjUhv52RsCvePOwyXv5pxKQ3ujfUCqnjkgU8NrKgn2A6l6wiCTcEYF8dK1e882J67dQKq8iEzuy5yGBtfBuAX0VJkw9kwNFZUE7w/KIVUPBMq0oBIRSRhS9c4oZGqAVP0yKpkaIFU/jFKmBkiVl1HL1ACp8jAJmRogVVomJVMDpErDJGVqgFRxmbRMDZAqDpCpBaTqBmTaAaQ6Dsh0AEgVBmQyAKlsQKYAINVhINMRlCwV12U5D40yApk6ECjVyrUTSoB73xnXI0NuDnyeWz3ZM0qEfgbI1IVAqeYUERXphsNZcYKhSPw41MnHgsB+5OTkPJD8OJawKyuO2GMZ93lLYD8c1kOdUke47pWs+7MSZYwb23uoSwLP4cAYijri3uMDp6OzVO49zgL2B6nacHhAXlEH3OtPOT0xpFoE7A9SCZxfppDROV35QB1hSGWHM8uk+1xxGHf6mhWHiyjbd05vMKTyw/3IZL2D3JwY3nHXpp/7ijMHzQyp9sM9yKT7XRn3NzO8V0i6oaIIMKR6Dvcn0yzF/rjurXwsKBIMqR7hnmTSfV8a9llRIO41J+zv+e4oIgyp+pVJ979KdeDZ1vtFnX+JpywV9y/TiWG/FXXA8O+bU2R4ilJxzzLpZ/D1IJ2fibn3uPDsY0EJ4JFK9XLXD7muW7qherIxH2vX3r948WJN8fHt/zd1Z+35fZIpB93xWrgvn42bz4ci1TOhCpKJDJ8hRtDsm8EvGWOU6olQhck0CcYm1YNQkKk/xiTVRijI1D9jkeql3p1BpgI4QqovVBjSQ4npkKkQAqWSYr4ZFYQINTNstybIlI1AqYoa72iZ+H5NkCk7gVIVgwj188Dv1wSZesMo1XcqCBHqI+3OFsvPIFPPeKT6XNr5eSUfyAV27933C9f+pDpA/+HaBWQqA5HKnaO1+/YT1edHvv/mfn5FhfFK/lBx5gSKReW5osJ5SQBEBEKBqEAoEBUIBaICoUBUIBSICoQCUYFQICoQCkQFQoGoQCgQFQgFogKhQFReEfBxcqBue40Sn6dAKD+n2nbiZJMvS6orX384wZY0YXDJi8PMtTPXbjjRCg1DAULFp3LtcqpiQah0VFSLdc2ZV8PqEwiVHom/bngi6wVCqDxUNBGpIFQ+ZLTK6KVC2sCPjKzeNRhWBAmVo5Hq7VjzVxDKz3d38j/u+6UmPeeuvaP60uZDpJKVRS0z593To9C/XFuWLiKE6ogmMpd6Jye5qE+Gl52QbcabhlnzjduPyPWVCpULMVQk5OS6JkLJKOw1pUMuszIFk+S5zktLSUCoyGiPlVqqhgXVMdmcCgFCJUAvRf+jPFRUJ1CLmM0OQiXCSSWxTs75nWQ2Own2O6/z1wUIlRCdimdN+dhMvtunVBAqPV8pLmLXO97IFUKkpgOy0aMqP1OiJq5VYYiG+j16avVTAFbluSOiZEWWYZ1hSe5kJfadbe";

const CARD_ARROW_ICON =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAAtCAYAAAA6GuKaAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAMOSURBVHgB7Zg7bxpBFIWviUtbcjrbTUhjl4kfhbtsfgBK0vEoTCrKWIgeXKYBXCKKdIguSDRJxaZHAneBCjdAiQQ15NzRxiGOc2dmF2i8nzQa2J3dPXP37J0HUUhISIgftmhFvAZcRSKRV6j3vMOT+Xx+h7oLXFoRgUSzUIi8XCwWafoj9P8P29pqoBM3QTvgSzS0RiE274n1wwDXvoX4AfngGVlydnZ2iaqBckH+2UPUrw4PD2k0Gv0gS6wifXp6ytEt0ArxLPMRUZ+YXhMxbbgOwQzu+R7Cv9pcY2QPeDiNqkzrIwqr7MEq300aa0XzR4dIfCGD7BCQi/39/dvxePxT11BrD84SqKK0ARCcEoKkDY4omqMcIK35IYpypWu0LZ30cjHZcH5+TgcHB5zKaDqd0nA4VLUpiPY7VAWpjSgagh2yJJlMkuM4/xxn8Vxc16VarSbdggdaRxo1t6UryYeXs9ksHR0d0e7urio8gBwfH1MsFlO/Z7OZTrR6PIpLtqKBQz7p9/v3v7kDqVRKWYQ7wdE2wCEhxUofYuAUx1apVqtsM/UGGBPR8PUL6bwkOkoByOVyqvR6PUokEixEHef/BogBEz9EP7Bvi8WiskWlUlGF4YzCsKeDIok2nsD8hoWWSiXa2dmhfD5PzWbz/hx3hjGMtPhsyR4DsoD9W6/XlX/j8fhfghnOIMsfqAZRtBTpLhnAGSGTySjRrVaLCoXCo4NJu90mU9DxW+m8TjT3WPwoODs89O9jGOTmZRrSSXERcHJy0iJNvuYos895pFsRg06n81JqoBvGr5GqHKmNFF0/4Jmuro04y/PGf5c2y7WugXY+zdGmDcHPMlmha1cuWEkMsKJ4DpsEWX2bMIDgDyYNjRa2uBlPzF1aH2ofxLSx8WocN+UoGOVuS6w3bqx3mDDNLsMqn2g1dDkYtjtN1jtM8Pg3ePwOwnmi7nf6OoHYzxCbwP2s5zhBNyDTEG+zWmexN6jLNjtKD1nJVq+3NHOwEH4DUVFaegPoVNfb7uWhuRtEbEhISMgT5Bdtj0XdRfjvhwAAAABJRU5ErkJggg==";

/* ── PROJECTS DATA ───────────────────────────────────────────────── */
const ALL_PROJECTS = [
  { id: 2, title: "Kalpa",          year: "2022", categories: ["Branding", "3D Renders", "Animation", "Package"], videoPath: "/assets/1-D3jkv_mG.mp4",            pagePath: "/kalpa" },
  { id: 3, title: "Logo Designs",   year: "2022", categories: ["Branding"],                                        videoPath: "/assets/1-BvQ5gUh-.mp4",            pagePath: "/logo" },
  { id: 4, title: "Package design", year: "2023", categories: ["3D Renders", "Animation", "Package"],              videoPath: "/assets/1-OXpAWiZu.mp4",            pagePath: "/package" },
  { id: 5, title: "3D",             year: "2023", categories: ["3D Renders", "Animation"],                         videoPath: "/assets/h3d-C_AVKx8c.mp4",          pagePath: "/3d" },
  { id: 6, title: "Website Design", year: "2023", categories: ["Web Design", "Interface", "Ui/Ux"],                videoPath: "/assets/work6.mp4",    pagePath: "/website" },
  { id: 7, title: "UI/UX Projects", year: "2023", categories: ["Ui/Ux"],                                           videoPath: "/assets/01-W49LDOUJ.mp4",           pagePath: "/uiux" },
  { id: 8, title: "Magazines",      year: "2023", categories: ["Magazine", "Cover Page", "Layout"],                videoPath: "/assets/work8.mp4",    pagePath: "/magazine" },
  { id: 9, title: "Title Design",   year: "2023", categories: ["Title Design"],                                    videoPath: "/assets/htitle-S7xOcvJ7.mp4",       pagePath: "/titledesign" },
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
  const navigate = useNavigate();

  useEffect(() => {
    const shuffled = [...ALL_PROJECTS].sort(() => Math.random() - 0.5);
    setProjects(shuffled.slice(0, 2));
  }, []);

  const goToWorkSection = () => {
  navigate('/#work');


    setTimeout(() => {
      const workSection = document.getElementById('work');

      if (workSection) {
        workSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }, 500);
  };

  return (
    <div className="mgf-section">
      <div className="mgf-section__inner">
        <div className="mgf-header">

          <div className="mgf-header__label">
            • More Good Stuff
          </div>

          <div className="mgf-header__row">

            <h1 className="mgf-header__title">
              Latest From <br /> Our Studio
            </h1>

            <button
              onClick={goToWorkSection}
              className="mgf-browse-btn"
            >
              Browse our work
            </button>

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
   PropsSlider — drag-to-reveal comparison slider
   ================================================================ */
const PropsSlider = ({ leftImage, rightImage, centerIcon, labelColor = "red" }) => {
  const containerRef = useRef(null);
  const dividerRef   = useRef(null);
  const rightImgRef  = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [sliderPos,  setSliderPos]  = useState(0.5);
  const [doNudge,    setDoNudge]    = useState(false);
  const [nudgeCount, setNudgeCount] = useState(0);
  const [inView,     setInView]     = useState(false);

  const calcPos = useCallback((clientX) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    setSliderPos(Math.max(0, Math.min(1, (clientX - left) / width)));
  }, []);

  const applyPosition = useCallback(() => {
    if (!dividerRef.current || !rightImgRef.current) return;
    const pct = `${sliderPos * 100}%`;
    dividerRef.current.style.left = pct;
    rightImgRef.current.style.clipPath = `inset(0 0 0 ${pct})`;
  }, [sliderPos]);

  const onDragStart = useCallback((e) => {
    setIsDragging(true);
    setDoNudge(false);
    calcPos(e.type.includes("touch") ? e.touches[0].clientX : e.clientX);
  }, [calcPos]);

  const onDragEnd = useCallback(() => setIsDragging(false), []);

  const onDragMove = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    calcPos(e.type.includes("touch") ? e.touches[0].clientX : e.clientX);
  }, [isDragging, calcPos]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      setInView(visible);
      setDoNudge(visible);
      if (visible) setNudgeCount(0);
    }, { threshold: 0.1 });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => { if (containerRef.current) observer.unobserve(containerRef.current); };
  }, []);

  useEffect(() => {
    if (!inView || nudgeCount >= 6) return;
    const t = setTimeout(() => setNudgeCount((n) => n + 1), 2000);
    return () => clearTimeout(t);
  }, [inView, nudgeCount]);

  useEffect(() => { applyPosition(); }, [applyPosition]);

  useEffect(() => {
    if (containerRef.current)
      calcPos(containerRef.current.getBoundingClientRect().width / 2);
  }, [calcPos]);

  useEffect(() => {
    if (!isDragging) return;
    window.addEventListener("mousemove", onDragMove);
    window.addEventListener("touchmove", onDragMove, { passive: false });
    window.addEventListener("mouseup",   onDragEnd);
    window.addEventListener("touchend",  onDragEnd);
    return () => {
      window.removeEventListener("mousemove", onDragMove);
      window.removeEventListener("touchmove", onDragMove);
      window.removeEventListener("mouseup",   onDragEnd);
      window.removeEventListener("touchend",  onDragEnd);
    };
  }, [isDragging, onDragMove, onDragEnd]);

  const arrowClass = useMemo(
    () => (doNudge && nudgeCount < 6 ? "ps-arrow ps-arrow--nudge" : "ps-arrow"),
    [doNudge, nudgeCount]
  );

  return (
    <div ref={containerRef} className="ps-container">
      <img src={leftImage}  alt="Props"   className="ps-img ps-img--left"  draggable={false} />
      <img ref={rightImgRef} src={rightImage} alt="Package" className="ps-img ps-img--right"
           draggable={false} style={{ clipPath: "inset(0 0 0 50%)" }} />

      <div ref={dividerRef} className="ps-divider"
           onMouseDown={onDragStart} onTouchStart={onDragStart} style={{ left: "50%" }}>
        <div className="ps-divider__line" />
        <div className={`ps-handle ${arrowClass}`}
             style={{ backgroundImage: `url(${centerIcon})`, backgroundSize: "contain",
                      backgroundPosition: "center", backgroundRepeat: "no-repeat" }} />
      </div>

      {sliderPos >= 0.5 && (
        <div className="ps-label ps-label--left" style={{ color: labelColor }}>Props</div>
      )}
      {sliderPos <= 0.5 && (
        <div className="ps-label ps-label--right" style={{ color: labelColor }}>Package</div>
      )}
    </div>
  );
};

/* ================================================================
   Main Sterkros page
   ================================================================ */
const Sterkros = () => {
  const [muted, setMuted] = useState(true);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@google/model-viewer@latest/dist/model-viewer.min.js";
    document.body.appendChild(script);
  }, []);

  const toggleMute = () => setMuted((prev) => !prev);

  return (
    <div className="bg-beebg min-h-screen pt-20 flex flex-col">
      <Header isLoading={false} />

      <div className="sterkros-page flex-grow">

        {/* ── SECTION 1: HERO ── */}
        <section className="sterkros-hero">
          <div className="sterkros-hero__media">
            <video className="sterkros-hero__video" src="/assets/1-6VgHGL0U.mp4"
              autoPlay muted loop playsInline disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback" />
          </div>
          <div className="sterkros-hero__content">
            <h1 className="sterkros-hero__title">Sterkros Fitness <br /> company</h1>
            <p className="sterkros-hero__desc">
              Bee concept<sup>®</sup> crafted a sophisticated modern oil team crafted brand
              identity and packaging for Sterkros, amplifying their mission to empower
              fitness enthusiasts worldwide.
            </p>
            <p className="sterkros-hero__desc">
              Our efforts elevated Sterkros' presence, by encouraging individuals to reach
              their fitness goals.
            </p>
            <div className="sterkros-hero__scope">
              <p className="sterkros-hero__scope-title">Bee concept<sup>®</sup> Scope of Work:</p>
              <ul className="sterkros-hero__scope-list">
                <li>• Brand Identity &amp; Guideline</li>
                <li>• 3D Renders</li>
                <li>• Brand Collaterals</li>
                <li>• Motion Graphics</li>
                <li>• Packaging</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── SECTION 2: BRAND IDENTITY ── */}
        <section className="sterkros-brand-identity">
          <h2 className="sterkros-section-label">• Brand Identity</h2>
          <h1 className="sterkros-process-title">Explore the Process</h1>
          <p className="sterkros-body-text">
            The process began with a comprehensive analysis of the Sterkros Group's values,
            mission, and target audience. This initial research laid the foundation for
            developing a brand strategy that aligned with the team's goals and resonated
            with their target market. Bee concept® worked closely with the Sterkros Group
            to understand their vision, values, and unique selling propositions.
          </p>
          <p className="sterkros-body-text sterkros-body-text--spaced">
            Based on the insights gained from the research phase, Bee concept® proceeded to
            create a visual identity that embodied the Sterkros brand personality. This
            involved designing a distinctive logo that served as the centerpiece of the
            brand's visual representation. The logo was carefully crafted around the tilde
            symbol coupled with a triangle way of the "S" creating a recognizable visual
            symbol for the fitness team.
          </p>
          <p className="sterkros-body-text">
            Bee concept® selected a modern and sophisticated design for STERKROS centered
            around a rich emerald red, black, and white palette, which symbolizes energy,
            freshness, and strength. The logo fuses the "S" and Fitness Triangle in a bold
            monogram. Clean lines and a structured layout, enhanced by a sleek typographic
            system, give the professional look.
          </p>
          <hr className="sterkros-divider" />
          <div className="sterkros-identity-grid">
            <div className="sterkros-identity-item">
              <h3 className="sterkros-identity-item__title">Guide Lines</h3>
              <div className="sterkros-identity-item__img-wrap">
                <img src="/assets/ster.png" alt="Guide Lines" />
              </div>
            </div>
            <div className="sterkros-identity-item">
              <h3 className="sterkros-identity-item__title">Logo Type</h3>
              <div className="sterkros-identity-item__img-wrap">
                <img src="/assets/2-DsJHLEgf.png" alt="Logo Type" />
              </div>
            </div>
            <div className="sterkros-identity-item">
              <h3 className="sterkros-identity-item__title">Sign</h3>
              <div className="sterkros-identity-item__img-wrap">
                <img src="/assets/3-D3PxEn3b.png" alt="Sign" />
              </div>
            </div>
          </div>
          <hr className="sterkros-divider" />
        </section>

        {/* ── SECTION 3: FULL-WIDTH MUTABLE VIDEO ── */}
        <section className="sterkros-fullvideo-wrap">
          <video className="sterkros-fullvideo" src="/assets/2-B_qgcxac.mp4"
            loop muted={muted} autoPlay playsInline disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback" />
          <button className="sterkros-mute-btn" onClick={toggleMute}>
            <img src={muted ? "/assets/muted.png" : "/assets/unmuted.png"}
              alt="Toggle Sound" className="sterkros-mute-icon" />
          </button>
        </section>

        {/* ── SECTION 4: SPLIT MEDIA (video + image) ── */}
        <section className="sterkros-split-media">
          <div className="sterkros-split-media__half">
            <video src="/assets/3-D1eOYkHQ.mp4" className="sterkros-split-media__video"
              autoPlay loop muted playsInline disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback" />
          </div>
          <div className="sterkros-split-media__half">
            <img src="/assets/4-DDBwz_kF.png" alt="" className="sterkros-split-media__img" />
          </div>
        </section>

        {/* ── SECTION 5: QUOTE ── */}
        <section className="sterkros-quote-section">
          <h1 className="sterkros-quote-text">
            <img className="sterkros-quote-icon sterkros-quote-icon--open"
              src="/assets/quote1.png" alt="Opening Quote" />
            Experience the transformation brought by Bee concept<sup>®</sup> to STERKROS 2023 and{" "}
            <span className="sterkros-quote-year">
              2024.
              <img className="sterkros-quote-icon sterkros-quote-icon--close"
                src="/assets/quote2.png" alt="Closing Quote" />
            </span>
          </h1>
        </section>

        {/* ── SECTION 6: TWO IMAGES (40% / 60%) ── */}
        <section className="sterkros-img-row">
          <div className="sterkros-img-row__col sterkros-img-row__col--40">
            <img className="sterkros-img-row__img" src="/assets/5-47WzRpOM.png" alt="Visiting Cards" />
          </div>
          <div className="sterkros-img-row__col sterkros-img-row__col--60">
            <img className="sterkros-img-row__img" src="/assets/6-DtbZjjM1.png" alt="Oil Bottles" />
          </div>
        </section>

        {/* ── SECTION 7: IMAGE + VIDEO (45% / 60%) ── */}
        <section className="sterkros-img-video-row">
          <div className="sterkros-img-video-row__col sterkros-img-video-row__col--45">
            <img className="sterkros-img-video-row__media" src="/assets/7-CrAD75sn.png" alt="Gym bag" />
          </div>
          <div className="sterkros-img-video-row__col sterkros-img-video-row__col--60">
            <video className="sterkros-img-video-row__media" src="/assets/4-CDcs4o1D.mp4"
              autoPlay muted loop playsInline disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback" />
          </div>
        </section>

        {/* ── SECTION 8: TYPEFACE ── */}
        <section className="sterkros-typeface">
          <h2 className="sterkros-section-label">• Typeface</h2>
          <br />
          <div className="sterkros-typeface__header">
            <h1 className="sterkros-typeface__name">Sui Generis Regular</h1>
            <img src="/assets/sterkros-logo.png" alt="Sterkros Logo" className="sterkros-typeface__logo" />
          </div>
          <div className="sterkros-typeface__body">
            <p className="sterkros-typeface__desc">
              The Sui Generis font is a distinctive sans-serif typeface created by Typodermic
              Fonts Inc. It features a modern, rounded-square design with technical letterforms
              and industrial charm. Released in 2010, it is part of a family with 29 styles,
              including multiple weights, widths, italics, and even outline styles, making it
              versatile for various design projects. The font supports most Latin-based European
              languages and is ideal for display, headlines, logos, and packaging.
            </p>
            <img className="sterkros-typeface__sample" src="/assets/abcd-BFBbHaP9.png" alt="" />
          </div>
        </section>

        {/* ── SECTION 9: COLOR ── */}
        <section className="sterkros-color-section">
          <h1 className="sterkros-color-section__title">color</h1>
          <img className="sterkros-color-section__img" src="/assets/8-BD3vrP3Y.png" alt="" />
        </section>

        {/* ── SECTION 10: TWO IMAGES (50% / 50%) ── */}
        <section className="sterkros-two-col">
          <div className="sterkros-two-col__col">
            <img className="sterkros-two-col__img" src="/assets/9-DxREcN2c.png" alt="Visiting Cards" />
          </div>
          <div className="sterkros-two-col__col">
            <img className="sterkros-two-col__img" src="/assets/10-CQR3WHa2.png" alt="Oil Bottles" />
          </div>
        </section>

        {/* ── SECTION 11: PROPS AND PACKAGING ── */}
        <section className="sterkros-packaging">
          <h2 className="sterkros-section-label">• Props and Packaging</h2>
          <h1 className="sterkros-packaging__headline">
            Your packaging Design <br /> Will stand out.
          </h1>
        </section>

        {/* ── SECTION 12: DRAG-TO-REVEAL COMPARISON SLIDER ── */}
        <PropsSlider
          leftImage="/assets/left-DrjmYqDz.jpg"
          rightImage="/assets/right-CfQStppA.jpg"
          centerIcon="/assets/center-ChGkWs0G.png"
          labelColor="red"
        />

        {/* ── SECTION 13: FULL-WIDTH VIDEO ── */}
        <section className="sterkros-fullvideo-plain">
          <video className="sterkros-fullvideo-plain__video" src="/assets/5-DdgSlJfe.mp4"
            loop muted autoPlay playsInline disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback" />
        </section>

        {/* ── SECTION 14: PACKAGING PARAGRAPH ── */}
        <section className="sterkros-packaging-text">
          <p className="sterkros-body-text">
            Packaging design is key when designing branded merchandise offerings. Packaging
            can be as simple as wrapping or a logo placement or as complex as an overall
            industrial design of the shape, form, application, and usage of your product.
            Our experienced packaging designers are ready to take on a variety of challenges
            to suit your needs.
          </p>
        </section>

        {/* ── SECTION 15: IMAGE + VIDEO (50% / 50%) ── */}
        <section className="sterkros-two-col">
          <div className="sterkros-two-col__col">
            <img className="sterkros-two-col__img" src="/assets/11-DsvMdgQn.jpg" alt="Visiting Cards" />
          </div>
          <div className="sterkros-two-col__col">
            <video className="sterkros-two-col__img" src="/assets/6-DMZGEBEA.mp4"
              autoPlay muted loop playsInline disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback" />
          </div>
        </section>

        {/* ── SECTION 16: 3D MODEL VIEWER ── */}
        <section className="sterkros-model-section">
          {/* @ts-ignore */}
          <model-viewer src="/assets/ss.glb" alt="A 3D model of an object"
            camera-controls auto-rotate disable-zoom ar
            style={{ width: "100%", height: "600px" }}
            className="sterkros-model-viewer" />
        </section>

        {/* ── SECTION 17: FULL-WIDTH IMAGE ── */}
        <section className="sterkros-fullimg">
          <img className="sterkros-fullimg__img" src="/assets/12-B9tDlQtM.png" alt="" />
        </section>

        {/* ── SECTION 18: THANKS ── */}
        <section className="sterkros-thanks">
          <h1 className="sterkros-thanks__title">THANKS</h1>
          <p className="sterkros-thanks__subtitle">To The Whole Sterkros Team!</p>
        </section>

        {/* ── SECTION 19: MORE GOOD STUFF / LATEST FROM OUR STUDIO ── */}
        <MoreGoodStuff />

      </div>

      <Footer />
    </div>
  );
};

export default Sterkros;
